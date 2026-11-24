#!/usr/bin/env python3
"""Serve only the built Mathcards app over a read-only loopback preview."""
from __future__ import annotations

import argparse
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
ARTIFACT = ROOT / 'dist' / 'index.html'


def handler_for(artifact: Path):
    """Allowlist app and identity routes; never expose a workspace directory."""
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            self.respond(False)

        def do_HEAD(self):
            self.respond(True)

        def respond(self, head_only):
            route = urlsplit(self.path).path
            if route not in ('/', '/index.html', '/__mathcards_preview__'):
                self.send_error(404, 'This preview serves only the built app.')
                return
            try:
                body = artifact.read_bytes()
            except OSError:
                self.send_error(503, 'Build the local app first: python tools/build.py')
                return
            mime = 'text/html; charset=utf-8'
            if route == '/__mathcards_preview__':
                body = json.dumps({'app': 'mathcards', 'bytes': len(body),
                                   'sha256': hashlib.sha256(body).hexdigest(),
                                   'loopbackOnly': True}).encode('utf-8')
                mime = 'application/json; charset=utf-8'
            self.send_response(200)
            self.send_header('Content-Type', mime)
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            if not head_only:
                self.wfile.write(body)

        def log_message(self, *_):
            pass

    return Handler


def create_server(artifact: Path = ARTIFACT, port: int = 0):
    return ThreadingHTTPServer(('127.0.0.1', port), handler_for(artifact))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=0,
                        help='Local port; 0 selects an available port.')
    args = parser.parse_args()
    if not 0 <= args.port <= 65535:
        parser.error('Port must be between 0 and 65535.')
    if not ARTIFACT.is_file():
        parser.error('Build the local app first: python tools/build.py')
    with create_server(port=args.port) as server:
        print(json.dumps({'url': f'http://127.0.0.1:{server.server_port}/',
                          'app': 'mathcards', 'loopbackOnly': True}), flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
