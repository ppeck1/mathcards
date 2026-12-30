import gzip
import hashlib
import http.client
import json
import socket
from pathlib import Path
import sys
import tempfile
import threading
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'tools'))
from preview import create_server
from web_delivery import build_web
from check_generated import web_artifact_errors


class WebPreview(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary.name)
        self.source = self.root/'source'
        self.source.mkdir()
        self.css = self.source/'theme.css'
        self.js = self.source/'runtime.js'
        self.css.write_text('body {color:black}\n', encoding='utf-8')
        self.js.write_text('globalThis.fixture='+json.dumps('complete content '*500)+';\n', encoding='utf-8')
        self.offline = b'<!doctype html><main>Offline atlas</main>'
        self.web = self.root/'web'
        self.manifest = build_web(self.web, '<head><!-- ATLAS_STYLES --></head><main></main><!-- ATLAS_SCRIPTS -->', [self.css], [self.js], '1.0.0', self.offline)
        self.server = create_server(self.root/'index.html', web=True)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        self.temporary.cleanup()

    def request(self, path, headers=None):
        client = http.client.HTTPConnection('127.0.0.1', self.server.server_port, timeout=5)
        client.request('GET', path, headers=headers or {})
        response = client.getresponse()
        result = response.status, dict(response.getheaders()), response.read()
        client.close()
        return result

    def test_web_entry_assets_gzip_and_offline_download_match(self):
        status, headers, body = self.request('/?review=ready')
        self.assertEqual(status, 200)
        self.assertEqual(headers['Cache-Control'], 'no-store')
        self.assertEqual(hashlib.sha256(body).hexdigest(), self.manifest['index_sha256'])
        script = next(item for item in self.manifest['assets'] if item['kind'] == 'script')
        status, headers, body = self.request('/'+script['path'], {'Accept-Encoding':'gzip'})
        self.assertEqual(status, 200)
        self.assertEqual(headers['Content-Encoding'], 'gzip')
        self.assertRegex(headers['Server-Timing'], r'^preview;dur=\d+\.\d{2}$')
        self.assertEqual(hashlib.sha256(gzip.decompress(body)).hexdigest(), script['sha256'])
        self.assertIn('immutable', headers['Cache-Control'])
        self.assertEqual(self.request('/standalone.html')[2], self.offline)
        self.assertEqual(web_artifact_errors(self.web, self.offline), [])

    def test_connection_reuse_keeps_framing_and_checks_permissions_each_time(self):
        script = next(item for item in self.manifest['assets'] if item['kind'] == 'script')
        client = http.client.HTTPConnection('127.0.0.1', self.server.server_port, timeout=5)
        self.addCleanup(client.close)
        client.request('GET', '/')
        connection = client.sock
        self.assertEqual(client.getresponse().read(), (self.web/'index.html').read_bytes())
        for method in ('HEAD', 'GET'):
            client.request(method, '/'+script['path'], headers={'Accept-Encoding': 'gzip'})
            self.assertIs(client.sock, connection)
            response = client.getresponse()
            body = response.read()
            if method == 'HEAD':
                self.assertEqual(body, b'')
                length = int(response.getheader('Content-Length'))
            else:
                self.assertEqual(len(body), length)
                self.assertEqual(hashlib.sha256(gzip.decompress(body)).hexdigest(), script['sha256'])
        self.manifest['assets'].remove(script)
        (self.web/'build-manifest.json').write_text(json.dumps(self.manifest), encoding='utf-8')
        client.request('GET', '/'+script['path'])
        self.assertIs(client.sock, connection)
        self.assertEqual(client.getresponse().status, 404)

    def test_browser_connection_burst_is_queued_before_workers_accept(self):
        # Three ordinary HTTP/1 browser windows can open six connections each.
        # Connect before accepting: a fast fixture response must not hide a
        # too-small listener queue by draining it between connections.
        pending = create_server(self.root/'index.html', web=True)
        connections = []
        worker = None
        try:
            for _ in range(18):
                connection = socket.create_connection(('127.0.0.1', pending.server_port), timeout=1)
                connections.append(connection)
                connection.sendall(b'GET / HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n')
            worker = threading.Thread(target=pending.serve_forever, daemon=True)
            worker.start()
            for connection in connections:
                connection.settimeout(5)
                with connection.makefile('rb') as response:
                    self.assertIn(b' 200 ', response.readline())
                    body = response.read().split(b'\r\n\r\n', 1)[1]
                    self.assertEqual(body, (self.web/'index.html').read_bytes())
        finally:
            for connection in connections:
                connection.close()
            if worker is not None:
                pending.shutdown()
                worker.join()
            pending.server_close()

    def test_gzip_negotiation_honors_weights_and_explicit_refusals(self):
        script = next(item for item in self.manifest['assets'] if item['kind'] == 'script')
        cases = {
            '': False,
            'br': False,
            'x-gzip-like': False,
            'gzip': True,
            'GZip; Q=1.000': True,
            'br, gzip;q=0.001': True,
            '*': True,
            '*;q=0.5': True,
            '*;q=0': False,
            'gzip;q=0': False,
            'gzip;q=0, *;q=1': False,
            '*;q=1, gzip;q=0.000': False,
            '*;q=0, gzip;q=0.5': True,
            'gzip;q=1, gzip;q=0': False,
            'gzip;q=NaN, *': False,
            'gzip;q=infinity': False,
            'gzip;q=-1': False,
            'gzip;q=1.001': False,
            'gzip;q=0.1234': False,
            'gzip;q=.5': False,
            'gzip;q=0.5;q=1': False,
            'gzip;other=1': False,
        }
        for encoding, expected in cases.items():
            with self.subTest(encoding=encoding):
                status, headers, body = self.request('/'+script['path'], {'Accept-Encoding':encoding})
                self.assertEqual(status, 200)
                self.assertEqual(headers.get('Content-Encoding') == 'gzip', expected)
                self.assertEqual(headers['Vary'], 'Accept-Encoding')
                raw = gzip.decompress(body) if expected else body
                self.assertEqual(hashlib.sha256(raw).hexdigest(), script['sha256'])

    def test_only_manifest_listed_files_are_exposed(self):
        (self.web/'secret.txt').write_text('not published', encoding='utf-8')
        (self.web/'assets'/'unknown.js').write_text('not published', encoding='utf-8')
        for path in ['/secret.txt', '/assets/unknown.js', '/src/app.js', '/assets/../../secret.txt']:
            self.assertEqual(self.request(path)[0], 404)
        self.assertTrue(web_artifact_errors(self.web, self.offline))

    def test_gzip_reuse_never_masks_replaced_or_unlisted_bytes(self):
        asset = next(item for item in self.manifest['assets'] if item['kind'] == 'script')
        url = '/' + asset['path']
        headers = {'Accept-Encoding': 'gzip'}
        path = self.web / asset['path']
        original = path.read_bytes()
        with patch('preview.gzip.compress', wraps=gzip.compress) as compress:
            with patch.object(Path, 'read_bytes', side_effect=AssertionError('unnecessary disk read')):
                for _ in range(2):
                    self.assertEqual(gzip.decompress(self.request(url, headers)[2]), original)
                self.assertEqual(compress.call_count, 0)
            new = b'x' * len(original)
            path.write_bytes(new)
            self.assertEqual(gzip.decompress(self.request(url, headers)[2]), new)
            self.assertEqual(self.request(url)[2], new)
            path.unlink()
            self.assertEqual(self.request(url, headers)[0], 503)
            path.write_bytes(original)
            self.manifest['assets'].remove(asset)
            (self.web/'build-manifest.json').write_text(json.dumps(self.manifest), encoding='utf-8')
            self.assertEqual(self.request(url, headers)[0], 404)

    def test_a_manifest_cannot_expose_a_file_outside_the_package(self):
        (self.root/'outside.js').write_text('outside', encoding='utf-8')
        self.manifest['assets'].append({'path':'assets/../../outside.js','kind':'script','bytes':7,'sha256':'bad'})
        (self.web/'build-manifest.json').write_text(json.dumps(self.manifest), encoding='utf-8')
        self.assertEqual(self.request('/assets/../../outside.js')[0], 404)
        self.assertTrue(web_artifact_errors(self.web, self.offline))

    def test_corrupt_public_bytes_are_rejected(self):
        script = next(item for item in self.manifest['assets'] if item['kind'] == 'script')
        (self.web/script['path']).write_text('corrupt', encoding='utf-8')
        self.assertTrue(any('mismatch' in error for error in web_artifact_errors(self.web, self.offline)))


if __name__ == '__main__':
    unittest.main()
