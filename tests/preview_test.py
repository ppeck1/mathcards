"""Exercise the real loopback handler without opening a browser."""
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

spec = importlib.util.spec_from_file_location('mathcards_preview', Path(__file__).resolve().parents[1] / 'tools' / 'preview.py')
preview = importlib.util.module_from_spec(spec)
spec.loader.exec_module(preview)


class PreviewTests(unittest.TestCase):
    def test_only_app_routes_are_served_and_updated_bytes_are_not_cached(self):
        with tempfile.TemporaryDirectory() as directory:
            artifact = Path(directory) / 'index.html'
            artifact.write_bytes(b'<main>First local build</main>')
            (Path(directory) / 'private.txt').write_text('Never served')
            server = preview.create_server(artifact)
            self.assertEqual(server.server_address[0], '127.0.0.1')
            worker = threading.Thread(target=server.serve_forever, daemon=True)
            worker.start()
            base = f'http://127.0.0.1:{server.server_port}'
            try:
                for route in ['/', '/index.html?review=fresh']:
                    with urlopen(base + route) as response:
                        self.assertEqual(response.read(), artifact.read_bytes())
                        self.assertEqual(response.headers['Cache-Control'], 'no-store')
                with urlopen(Request(base + '/', method='HEAD')) as response:
                    self.assertEqual(response.read(), b'')
                    self.assertEqual(int(response.headers['Content-Length']), artifact.stat().st_size)
                for route in ['/private.txt', '/.local/private.txt', '/../private.txt', '/%2e%2e/private.txt', '/src/index.html']:
                    with self.assertRaises(HTTPError) as error:
                        urlopen(base + route)
                    self.assertEqual(error.exception.code, 404)
                artifact.write_bytes(b'<main>Rebuilt locally</main>')
                with urlopen(base + '/') as response:
                    self.assertEqual(response.read(), artifact.read_bytes())
                with urlopen(base + '/__mathcards_preview__') as response:
                    identity = json.load(response)
                self.assertEqual(identity['sha256'], hashlib.sha256(artifact.read_bytes()).hexdigest())
                self.assertEqual(identity['bytes'], artifact.stat().st_size)
                self.assertTrue(identity['loopbackOnly'])
            finally:
                server.shutdown()
                server.server_close()
                worker.join(timeout=5)
