import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// This is a bounded CSS contract, not a browser/screen-reader audit. It catches
// the original low-contrast journey label and breakpoint-specific microprint.
const read = name => fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8');
const experience = read('experience.css');
const studio = read('studio.css');
const hosts = [
  'experience.css',
  'studio.css',
  'life-story.css',
  'story-stage.css',
  'workspace-panel.css',
  'workspace-library.css',
  'explore-browser.css',
  'atlas-search.css'
];
const rootToken = name => experience.match(new RegExp(name + ':\\s*([^;]+);'))?.[1].trim();
const resolve = value => value?.replace(/var\((--[a-z-]+)\)/g, (_match, name) => rootToken(name));
const rules = css => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)];
function property(css, selector, name) {
  const matching = rules(css).filter(rule =>
    rule[1].split(',').some(candidate => candidate.trim() === selector)
  );
  return matching
    .map(rule => rule[2].match(new RegExp('(?:^|;)\\s*' + name + ':\\s*([^;]+)'))?.[1].trim())
    .filter(Boolean)
    .at(-1);
}
function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const rgb = [1, 3, 5]
    .map(start => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map(channel => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('shared label and secondary type tokens start at 12, 13 and 14 CSS pixels', () => {
  assert.equal(rootToken('--text-label'), '0.75rem');
  assert.equal(rootToken('--text-small'), '0.8125rem');
  assert.equal(rootToken('--text-body-secondary'), '0.875rem');
  for (const name of hosts) {
    const css = read(name);
    for (const declaration of css.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g))
      assert.ok(Number(declaration[1]) >= 12, `${name}: ${declaration[0]}`);
    for (const declaration of css.matchAll(/font:\s*(?:\d{3}\s+)?(\d+(?:\.\d+)?)px(?:\/|\s)/g))
      assert.ok(Number(declaration[1]) >= 12, `${name}: ${declaration[0]}`);
  }
});

test('supporting ink has normal-text contrast on paper, controls and journey surfaces', () => {
  const ink = rootToken('--supporting-ink'),
    muted = rootToken('--muted');
  for (const background of [
    rootToken('--paper'),
    rootToken('--surface'),
    '#eff2e6',
    '#f4f7ee',
    '#edf3e4'
  ]) {
    assert.ok(contrast(ink, background) >= 4.5, `${ink} on ${background}`);
    assert.ok(contrast(muted, background) >= 4.5, `${muted} on ${background}`);
  }
  const background = property(studio, '.journey-status', 'background');
  const actual = resolve(property(studio, '.journey-status > div > span', 'color'));
  assert.ok(contrast(actual, background) >= 4.5);
  assert.ok(contrast('#83986a', background) < 4.5, 'The old regression fixture must fail.');
  assert.equal(property(studio, '.journey-status > div > span', 'font-size'), 'var(--text-label)');
});

test('dark-scene explanatory text retains contrasting ink rather than light-surface colors', () => {
  const actual = resolve(property(experience, '.visual-caption', 'color'));
  assert.ok(contrast(actual, rootToken('--stage')) >= 4.5);
  assert.equal(actual, rootToken('--supporting-on-stage'));
});

test('shared native controls remain touch-sized and only redundant mobile hints are removed', () => {
  for (const selector of [
    '.lab .view-switch button',
    '.lab .focus-toggle',
    '.lab-transport .motion-toggle',
    '.lab-transport .pin-toggle'
  ])
    assert.equal(property(studio, selector, 'min-height'), '44px', selector);
  assert.equal(property(studio, '.lab .interaction-hint', 'display'), 'none');
  assert.notEqual(property(studio, '.studio-metadata .scale-chip', 'display'), 'none');
  assert.notEqual(property(studio, '.camera-control label', 'display'), 'none');
  assert.match(studio, /@media\s*\(prefers-reduced-motion:reduce\)/);
  assert.match(studio, /@media\s*\(forced-colors:\s*active\)/);
});

test('long notation search hits can wrap without pushing their title and destination off a narrow viewport', () => {
  const search = read('atlas-search.css');
  assert.equal(property(search, '.search-hit-title', 'flex-wrap'), 'wrap');
  assert.equal(property(search, '.search-hit-title strong', 'min-width'), '0');
  assert.equal(property(search, '.search-hit-title strong', 'overflow-wrap'), 'anywhere');
  assert.equal(property(search, '.search-hit-symbol', 'max-width'), '100%');
  assert.equal(property(search, '.search-hit-symbol', 'overflow-wrap'), 'anywhere');
});
