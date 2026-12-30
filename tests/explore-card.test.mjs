import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Tiles = require('../src/explore-card.js');
const Learning = require('../src/learning-order.js');
const cards = Learning.order(
  fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(name => name.endsWith('.json'))
    .map(name =>
      JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
    )
);
const esc = value =>
  String(value).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

test('all canonical Explore tiles have distinct title bindings and named story links', () => {
  assert.equal(cards.length, 367);
  const ids = new Set(),
    names = new Set(),
    targets = new Set();
  for (const [offset, card] of cards.entries()) {
    const before = JSON.stringify(card),
      preview = '<svg data-preview="' + card.slug + '" aria-hidden="true"></svg>',
      html = Tiles.render(card, { index: offset + 1, preview }),
      labelledBy = html.match(/^<article class="card-tile" aria-labelledby="([^"]+)">/)[1],
      heading = html.match(/<h3 id="([^"]+)">([^<]*)<\/h3>/),
      name = html.match(/aria-label="([^"]+)"/)[1],
      href = html.match(/<a href="([^"]+)" data-explore-card="([^"]+)"/);
    assert.equal(heading[1], labelledBy);
    assert.equal(heading[2], esc(card.title));
    assert.equal(
      name,
      (card.interactive.mode === 'guided' ? 'Follow the reasoning: ' : 'Try the model: ') +
        esc(card.title)
    );
    assert.ok(
      html.includes(card.interactive.mode === 'guided' ? 'Worked guide' : 'Interactive model')
    );
    assert.equal(href[1], '#card/' + card.slug);
    assert.equal(href[2], card.slug);
    assert.ok(html.includes(preview), 'The generated preview is retained byte-for-byte.');
    assert.ok(html.includes(String(offset + 1).padStart(2, '0') + ' / '));
    assert.ok(html.includes(esc(card.branches.join(' · '))));
    assert.match(html, /<span aria-hidden="true">↗<\/span>/);
    assert.ok(html.includes(card.examples.length + ' worked examples'));
    assert.ok(html.includes('<p>' + esc(card.purpose) + '</p>'));
    for (const className of ['tile-art', 'tile-index', 'tile-content', 'tile-footer'])
      assert.ok(html.includes('class="' + className + '"'));
    ids.add(labelledBy);
    names.add(name);
    targets.add(href[1]);
    assert.equal(JSON.stringify(card), before);
  }
  assert.equal(ids.size, cards.length);
  assert.equal(names.size, cards.length);
  assert.equal(targets.size, cards.length);
});

test('authored text stays escaped while an explicitly trusted preview remains markup', () => {
  const card = {
    slug: 'safe-card',
    title: 'A <script> & "quoted" \'name\'',
    branches: ['<img onerror="bad">', 'A & B'],
    purpose: 'Fallback <text>',
    examples: [{}]
  };
  const summary = '<img src=x onerror="bad"> & \'summary\'',
    options = Object.freeze({ index: 27, preview: '<svg><path d="M0 0L1 1"/></svg>', summary }),
    before = JSON.stringify(card),
    html = Tiles.render(card, options);
  assert.doesNotMatch(html, /<script>|<img|onerror="bad"/);
  assert.ok(html.includes('<h3 id="explore-card-title-safe-card">' + esc(card.title) + '</h3>'));
  assert.ok(html.includes('aria-label="Open the lesson: ' + esc(card.title) + '"'));
  assert.ok(html.includes('<p>' + esc(summary) + '</p>'));
  assert.ok(html.includes(esc(card.branches.join(' · '))));
  assert.ok(html.includes(options.preview));
  assert.ok(html.includes('1 worked example</span>'));
  assert.equal(JSON.stringify(card), before);
  assert.equal(options.summary, summary);
  assert.ok(Tiles.render(card).includes('<p>' + esc(card.purpose) + '</p>'));
});

test('unsafe or inherited slugs cannot become a tile identity or navigation target', () => {
  for (const slug of [
    undefined,
    '',
    '__proto__',
    'toString',
    'hasOwnProperty',
    '../card',
    'a/b',
    'a?x',
    'a#x',
    'a"b',
    '<img>',
    '-card',
    'card-',
    'a--b',
    'two words'
  ])
    assert.throws(() => Tiles.render({ slug, title: 'Invalid' }), /canonical safe slug/);
  assert.throws(
    () => Tiles.render(Object.create({ slug: 'inherited', title: 'Inherited' })),
    /canonical safe slug/
  );
  for (const slug of ['constructor', 'prototype']) {
    const html = Tiles.render({ slug, title: 'Safe string identity' });
    assert.ok(html.includes('id="explore-card-title-' + slug + '"'));
    assert.ok(html.includes('href="#card/' + slug + '"'));
  }
  for (const card of [null, undefined, [], 'card'])
    assert.throws(() => Tiles.render(card), /canonical safe slug/);
  for (const title of [undefined, '', '  ', 2])
    assert.throws(() => Tiles.render({ slug: 'safe', title }), /needs a title/);
  for (const index of [0, -1, 1.5, NaN, Infinity, '1'])
    assert.throws(() => Tiles.render(cards[0], { index }), /positive integer/);
  assert.throws(() => Tiles.render(cards[0], { preview: {} }), /trusted generated markup/);
});

test('the classic script exports an inert frozen renderer without browser globals or model calls', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/explore-card.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(Object.keys(context), ['AtlasExploreCard']);
  assert.ok(Object.isFrozen(context.AtlasExploreCard));
  assert.equal(
    context.AtlasExploreCard.render(cards[0], { index: 1, summary: 'Original summary' }),
    Tiles.render(cards[0], { index: 1, summary: 'Original summary' })
  );
});
