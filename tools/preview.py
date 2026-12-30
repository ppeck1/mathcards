#!/usr/bin/env python3
"""Serve only the built Mathcards app over a read-only loopback preview."""
from __future__ import annotations

import argparse
import hashlib
import gzip
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import time
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
ARTIFACT = ROOT / 'dist' / 'index.html'


class PreviewHTTPServer(ThreadingHTTPServer):
    # A browser opens several asset connections at once. Keep bursts from
    # concurrent review windows queued while the worker threads begin.
    request_queue_size = 64


def accepts_gzip(header):
    """Honor an explicit gzip refusal before a wildcard encoding preference."""
    qualities = {}
    for entry in header.split(','):
        parts = [part.strip() for part in entry.split(';')]
        coding = parts[0].lower()
        if coding not in ('gzip', '*'):
            continue
        quality = 1000
        if len(parts) > 1:
            # Invalid or duplicate weights decline this coding. Do not let
            # float parsing accept NaN, infinity or a weight outside [0, 1].
            match = re.fullmatch(r'q\s*=\s*(0(?:\.[0-9]{0,3})?|1(?:\.0{0,3})?)',
                                 parts[1], flags=re.IGNORECASE) if len(parts) == 2 else None
            if not match:
                quality = 0
            else:
                whole, _, fraction = match[1].partition('.')
                quality = int(whole) * 1000 + int((fraction + '000')[:3])
        # A repeated coding with an explicit refusal remains refused.
        qualities[coding] = min(qualities.get(coding, quality), quality)
    return qualities.get('gzip', qualities.get('*', 0)) > 0


def _assets(root, *, include_retained=True):
    manifest = json.loads((root/'build-manifest.json').read_text(encoding='utf-8'))
    groups = ('retained_assets', 'assets') if include_retained else ('assets',)
    return {item['path']: item for group in groups
            for item in manifest.get(group, [])
            if isinstance(item, dict) and isinstance(item.get('path'), str)
            and re.fullmatch(r'assets/[\w.-]+\.(?:js|css)', item['path'])}


def _file_version(path):
    stat = path.stat()
    return stat.st_dev, stat.st_ino, stat.st_size, stat.st_mtime_ns, stat.st_ctime_ns


def _prepare_gzip(root):
    """Compress the current entry's immutable files once per preview process."""
    prepared = {}
    try:
        assets = _assets(root, include_retained=False)
    except (OSError, ValueError):
        return prepared
    for name, item in assets.items():
        if item.get('on_demand'):
            continue
        path = root/name
        try:
            if not path.resolve().is_relative_to(root.resolve()):
                continue
            version = _file_version(path)
            raw = path.read_bytes()
        except OSError:
            continue
        if len(raw) >= 1024 and hashlib.sha256(raw).hexdigest() == item.get('sha256'):
            prepared[name] = (version, gzip.compress(raw, compresslevel=6, mtime=0))
    return prepared


def handler_for(artifact: Path, web=False):
    """Allowlist app and identity routes; never expose a workspace directory."""
    root = artifact.parent / 'web' if web else artifact.parent
    prepared = _prepare_gzip(root) if web else {}

    class Handler(BaseHTTPRequestHandler):
        # Reuse the document connection for assets. All successful responses
        # have a Content-Length and send_error closes the connection.
        protocol_version = 'HTTP/1.1'
        disable_nagle_algorithm = True
        timeout = 10

        def do_GET(self):
            self.respond(False)

        def do_HEAD(self):
            self.respond(True)

        def respond(self, head_only):
            # This read-only server does not consume request bodies. Never
            # interpret unread body bytes as another request on the socket.
            if 'Transfer-Encoding' in self.headers or 'Content-Length' in self.headers:
                self.close_connection = True
            started = time.perf_counter()
            route = urlsplit(self.path).path
            if web:
                try:
                    allowed = set(_assets(root))
                except (OSError, ValueError):
                    self.send_error(503, 'Build the web app first.')
                    return
                allowed.update(('standalone.html', 'build-manifest.json'))
            else:
                allowed = set()
            relative = route[1:] if route.startswith('/') else route
            if route not in ('/', '/index.html', '/__mathcards_preview__') and relative not in allowed:
                self.send_error(404, 'This preview serves only the built app.')
                return
            target = (root/'index.html' if web else artifact) if route in ('/', '/index.html', '/__mathcards_preview__') else root/relative
            if not target.resolve().is_relative_to(root.resolve()):
                self.send_error(404, 'The requested file is outside the app.')
                return
            wants_gzip = web and route != '/__mathcards_preview__' and accepts_gzip(
                ','.join(self.headers.get_all('Accept-Encoding', [])))
            cached = prepared.get(relative) if wants_gzip else None
            try:
                # The manifest allowlist and path check above still apply to every
                # request. Only content-addressed, unchanged assets use this path.
                reuse = cached is not None and cached[0] == _file_version(target)
                body = cached[1] if reuse else target.read_bytes()
            except OSError:
                self.send_error(503, 'Build the local app first: python tools/build.py')
                return
            mime = 'text/html; charset=utf-8'
            if target.suffix == '.js':
                mime = 'application/javascript; charset=utf-8'
            elif target.suffix == '.css':
                mime = 'text/css; charset=utf-8'
            elif target.suffix == '.json':
                mime = 'application/json; charset=utf-8'
            if route == '/__mathcards_preview__':
                body = json.dumps({'app': 'mathcards', 'bytes': len(body),
                                   'sha256': hashlib.sha256(body).hexdigest(),
                                   'loopbackOnly': True}).encode('utf-8')
                mime = 'application/json; charset=utf-8'
            can_compress = reuse or (web and route != '/__mathcards_preview__' and len(body) >= 1024)
            compressed = can_compress and wants_gzip
            if compressed and not reuse:
                body = gzip.compress(body, compresslevel=1, mtime=0)
            self.send_response(200)
            self.send_header('Content-Type', mime)
            self.send_header('Content-Length', str(len(body)))
            if self.close_connection:
                self.send_header('Connection', 'close')
            if web:
                self.send_header('Server-Timing', f'preview;dur={(time.perf_counter()-started)*1000:.2f}')
            self.send_header('Cache-Control', 'public, max-age=31536000, immutable' if web and relative.startswith('assets/') else 'no-store')
            if compressed:
                self.send_header('Content-Encoding', 'gzip')
            if can_compress:
                self.send_header('Vary', 'Accept-Encoding')
            self.end_headers()
            if not head_only:
                self.wfile.write(body)

        def log_message(self, *_):
            pass

    return Handler


def create_server(artifact: Path = ARTIFACT, port: int = 0, web=False):
    return PreviewHTTPServer(('127.0.0.1', port), handler_for(artifact, web=web))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=0,
                        help='Local port; 0 selects an available port.')
    parser.add_argument('--web', action='store_true', help='Preview the lightweight web entry and its allowlisted assets.')
    args = parser.parse_args()
    if not 0 <= args.port <= 65535:
        parser.error('Port must be between 0 and 65535.')
    if not ARTIFACT.is_file():
        parser.error('Build the local app first: python tools/build.py')
    start = time.perf_counter()
    with create_server(port=args.port, web=args.web) as server:
        print(json.dumps({'url': f'http://127.0.0.1:{server.server_port}/',
                          'app': 'mathcards', 'loopbackOnly': True,
                          'prepareMs': round((time.perf_counter()-start)*1000)}), flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
