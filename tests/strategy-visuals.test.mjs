import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  M = require('../src/strategic-games.js');
const attrs = html =>
  Object.fromEntries(Array.from(html.matchAll(/([\w-]+)="([^"]*)"/g), m => [m[1], m[2]]));
function markedRect(html, key) {
  const after = html.split('data-quantity="' + key + '"')[1];
  assert.ok(after, key);
  return attrs(after.match(/<rect\b[^>]*>/)[0]);
}
test('mixed outcome rectangles measure independent joint probabilities, including collapsed boundary cells', () => {
  for (const p of [0, 0.17, 0.65, 1])
    for (const q of [0, 0.35, 0.8, 1]) {
      const parameters = { ...M.defaults('mixed-strategies'), p, q };
      const r = M.evaluate('mixed-strategies', parameters),
        html = M.render('mixed-strategies', parameters, { compact: true });
      const cells = ['wLL', 'wLR', 'wRL', 'wRR'].map(key => markedRect(html, key));
      const areas = cells.map(a => Number(a.width) * Number(a.height)),
        whole = areas.reduce((a, b) => a + b, 0);
      assert.ok(whole > 0);
      ['wLL', 'wLR', 'wRL', 'wRR'].forEach((key, i) =>
        assert.ok(Math.abs(areas[i] / whole - r[key]) < 1e-7, key)
      );
      assert.equal(Number(cells[0].width), Number(cells[2].width));
      assert.equal(Number(cells[0].height), Number(cells[1].height));
      for (const key of [
        'cLR',
        'cRL',
        'output',
        'equilibriumP',
        'equilibriumQ',
        'gameValue',
        'regretA',
        'regretB',
        'worstCase'
      ])
        assert.ok(html.includes('data-quantity="' + key + '" data-value="' + r[key] + '"'), key);
      assert.doesNotMatch(html, /NaN|Infinity/);
    }
});
test('repeated graphics and data reveal only actual simultaneous history and fixed-scale discounted contributions', () => {
  for (const rounds of [1, 3, 8, 24])
    for (const discount of [0, 0.9, 0.95]) {
      const p = { ...M.defaults('repeated-games'), rounds, discount },
        r = M.evaluate('repeated-games', p);
      for (const view of ['geometry', 'graph']) {
        const html = M.render('repeated-games', p, { compact: true, view });
        assert.equal((html.match(/<th scope="row">/g) || []).length, rounds);
        assert.ok(html.includes('data-preserve-open'));
        assert.ok(html.includes('data-quantity="output" data-value="' + r.output + '"'));
        assert.doesNotMatch(html, /NaN|Infinity/);
        if (view === 'geometry') {
          const weights = Array.from(
            html.split('data-quantity="lastWeight"')[1].matchAll(/<rect\b[^>]*>/g)
          )
            .slice(0, 2)
            .map(m => attrs(m[0]));
          assert.ok(
            Math.abs(Number(weights[1].width) / Number(weights[0].width) - r.lastWeight) < 1e-7
          );
          for (const key of ['lastPayoffA', 'lastPayoffB', 'lastWeightedA', 'lastWeightedB']) {
            const tail = html.split('data-quantity="' + key + '"')[1],
              rects = Array.from(tail.matchAll(/<rect\b[^>]*>/g))
                .slice(0, 2)
                .map(m => attrs(m[0]));
            assert.ok(
              Math.abs(Number(rects[1].width) / Number(rects[0].width) - r[key] / 5) < 1e-7,
              key
            );
          }
        } else {
          const paths = Array.from(html.matchAll(/<polyline points="([^"]*)"/g));
          assert.equal(paths.length, 2);
          for (const [, points] of paths) assert.equal(points.trim().split(/\s+/).length, rounds);
        }
      }
    }
});
test('pins retain the independent setup and fixed player perspective in both strategy modules', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      baseline =
        id === 'mixed-strategies'
          ? { ...p, p: 0.2, q: 0.8, left: 4 }
          : { ...p, rounds: 24, discount: 0.95, strategyB: 'defect' };
    const expected = M.evaluate(id, baseline),
      before = JSON.stringify({ p, baseline });
    for (const compact of [true, false])
      for (const view of ['geometry', 'graph']) {
        const html = M.render(id, p, { compact, view, baseline });
        assert.ok(
          html.includes('data-quantity="baselineOutput" data-value="' + expected.output + '"')
        );
        assert.doesNotMatch(html, /NaN|Infinity/);
      }
    assert.equal(JSON.stringify({ p, baseline }), before);
  }
});
