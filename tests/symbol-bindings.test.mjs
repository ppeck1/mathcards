import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Symbols = require('../src/symbol-bindings.js');
const Models = require('../src/models.js');
const Modules = require('../src/playground-modules.js');
const Visuals = require('../src/visuals.js');
const Spatial = require('../src/spatial.js');
const Scenes = require('../src/story-scenes.js');
const Guides = require('../src/local-completion.js');
const Metadata = require('../src/continuation-metadata.js');
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name =>
    JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
  );
const quantityKeys = html =>
  new Set([...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/)));
const essentialChangeTextOnly = {
  'complex-logarithm': ['i', 'Arg', 'π'],
  continuity: ['f', 'x'],
  'local-global-optimum': ['V', 'V′']
};
const essentialChangeIntegration = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/essential-change-integration.json', import.meta.url),
    'utf8'
  )
);
const duelTextOnly = { 'sponge-duel': ['p_i', 'V_j', 'i', 'j'] };
const duelIntegration = JSON.parse(
  fs.readFileSync(new URL('../content/planning/duel-integration.json', import.meta.url), 'utf8')
);
const strategyTextOnly = {
  'mixed-strategies': [],
  'repeated-games': ['t', 'u_A(t)', 'u_B(t)']
};
const strategyIntegration = JSON.parse(
  fs.readFileSync(new URL('../content/planning/strategy-integration.json', import.meta.url), 'utf8')
);

test('strategy text-only bindings are exactly the declared round index and indexed payoff functions', () => {
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(strategyIntegration.bindings).map(([slug, bindings]) => [
        slug,
        Object.entries(bindings)
          .filter(([, keys]) => !keys.length)
          .map(([token]) => token)
      ])
    ),
    strategyTextOnly
  );
  for (const [slug, bindings] of Object.entries(strategyIntegration.bindings))
    for (const [token, keys] of Object.entries(bindings)) {
      assert.deepEqual(Symbols.keysFor(slug, token), keys);
      assert.deepEqual(Metadata.bindings[slug][token], keys);
    }
});

test('duel text-only bindings are exactly the declared indexed functions and player labels', () => {
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(duelIntegration.bindings).map(([slug, bindings]) => [
        slug,
        Object.entries(bindings)
          .filter(([, keys]) => !keys.length)
          .map(([token]) => token)
      ])
    ),
    duelTextOnly
  );
  for (const [token, keys] of Object.entries(duelIntegration.bindings['sponge-duel'])) {
    assert.deepEqual(Symbols.keysFor('sponge-duel', token), keys);
    assert.deepEqual(Metadata.bindings['sponge-duel'][token], keys);
  }
});

test('essential-change text-only exceptions exactly match declared fixed or bound symbols', () => {
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(essentialChangeIntegration.bindings).map(([slug, bindings]) => [
        slug,
        Object.entries(bindings)
          .filter(([, keys]) => keys.length === 0)
          .map(([token]) => token)
      ])
    ),
    essentialChangeTextOnly,
    'Only these explicitly reviewed symbols lack a numerical scene quantity.'
  );
  for (const [slug, bindings] of Object.entries(essentialChangeIntegration.bindings)) {
    for (const [token, keys] of Object.entries(bindings)) {
      assert.deepEqual(Symbols.keysFor(slug, token), keys, slug + ' ' + token);
      assert.deepEqual(Metadata.bindings[slug][token], keys, slug + ' ' + token);
    }
  }
});

test('symbol bindings load offline, remain immutable and reject unknown inputs', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/symbol-bindings.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(typeof context.AtlasSymbolBindings.keysFor, 'function');
  assert.deepEqual(
    [...context.AtlasSymbolBindings.keysFor('function-composition', 'f')],
    ['function:f']
  );
  for (const slug of ['constructor', 'toString', '__proto__', 'unknown', null, {}]) {
    assert.deepEqual(Symbols.keysFor(slug, 'output'), []);
  }
  for (const token of [
    'constructor',
    'toString',
    '__proto__',
    'output',
    'prior ',
    'Prior',
    null,
    {}
  ]) {
    assert.deepEqual(Symbols.keysFor('bayes-theorem', token), []);
  }
  const keys = Symbols.keysFor('chaos-theory', 's');
  assert.ok(Object.isFrozen(keys));
  assert.throws(() => keys.push('unrelated'));
  assert.deepEqual(Symbols.keysFor('chaos-theory', 's'), ['seed']);
});

test('every mapped canonical grammar token resolves to an actual rendered quantity mark', () => {
  assert.equal(cards.length, Modules.list().length);
  const textOnly = new Set([
    'probability-distribution:X',
    'expected-value:X',
    'entropy:X',
    'entropy:log₂',
    'function-composition:∘',
    'real-logarithm:log',
    'derivative:lim',
    'probability:X',
    'partial-derivative:h',
    'computational-complexity:O(n)',
    'recurrence:k',
    'quantifier:x',
    'stability:k',
    'relation:x',
    'relation:y',
    'equivalence:c',
    'inference:a',
    'torque:N·m',
    'countability:ℵ₀',
    'finite-state-machine:Σ',
    'finite-state-machine:ε',
    'open-set:b',
    'quantifier-scope:x',
    'quantifier-scope:y',
    'quantifier-scope:o',
    // A general source divisor is a bound element, not the current selected a or b.
    'lattice-projection:d'
  ]);
  // These formal references are defined by the cards but are not values in
  // their focused scenes. A mark must never pretend to show an unshown value.
  for (const slug of ['joint-distribution', 'conditional-entropy', 'mutual-information'])
    for (const token of ['X', 'Y']) textOnly.add(slug + ':' + token);
  for (const [slug, tokens] of Object.entries({
    // Operators, function identities and the unknown population mean have no numerical scene value.
    'inverse-function': ['f', 'f⁻¹'],
    'geometric-series': ['∑', '∞'],
    'normal-mean-interval': ['μ'],
    'student-mean-interval': ['μ'],
    'normal-variance-interval': ['σ²'],
    'turing-machine': ['δ', '□', 'S', 'C', 'H', 'L', 'R'],
    proof: ['Γ', '→', '⊢', '⊨', 'MP'],
    'joint-distribution': ['P(X=x|Y=y)', 'H(X,Y)'],
    'conditional-entropy': ['p₀₀', 'p₀₁', 'p₁₀', 'p₁₁', 'p_X(x)', 'H(Y|X)'],
    'mutual-information': [
      'yₛ',
      'p₀₀',
      'p₀₁',
      'p₁₀',
      'p₁₁',
      'p_X(x)',
      'p_Y(y)',
      'P(X=x|Y=y)',
      'H(Y)',
      'H(X,Y)',
      'X ⟂ Y'
    ]
  }))
    for (const token of tokens) textOnly.add(slug + ':' + token);
  for (const [slug, tokens] of Object.entries(essentialChangeTextOnly))
    for (const token of tokens) textOnly.add(slug + ':' + token);
  for (const [slug, tokens] of Object.entries(duelTextOnly))
    for (const token of tokens) textOnly.add(slug + ':' + token);
  for (const [slug, tokens] of Object.entries(strategyTextOnly))
    for (const token of tokens) textOnly.add(slug + ':' + token);
  let mapped = 0,
    unmapped = 0,
    guided = 0,
    guidedSymbols = 0;
  for (const card of cards) {
    const p = Models.defaults(card.slug);
    const module = Modules.get(card.slug);
    const selections = [
      p,
      ...module.controls
        .filter(control => control.type === 'select')
        .flatMap(control => control.options.map(option => ({ ...p, [control.key]: option.value })))
    ];
    const html = selections
      .map(
        parameters =>
          Visuals.render(card.slug, parameters) +
          Spatial.render(card.slug, parameters) +
          Scenes.render(card.slug, parameters, { storyFocus: 'input' })
      )
      .join('');
    const present = quantityKeys(html);
    if (card.interactive.mode === 'guided') {
      assert.ok(Guides.has(card.slug), card.slug + ' is an installed guided provider');
      assert.equal(module.presentationKind, 'guided', card.slug);
      assert.deepEqual(
        card.grammar.output_symbol_bindings,
        {},
        card.slug + ' has no numerical symbol bindings'
      );
      assert.deepEqual(
        Object.keys(Metadata.bindings[card.slug]).sort(),
        card.grammar.symbols.map(symbol => symbol.token).sort(),
        card.slug + ' declares an explicit text-only binding for every scoped notation reader'
      );
      for (const { token } of card.grammar.symbols) {
        assert.deepEqual(
          Symbols.keysFor(card.slug, token),
          [],
          card.slug + ' ' + token + ' is a notation reader, not a numerical mark'
        );
        assert.deepEqual(
          Metadata.bindings[card.slug][token],
          [],
          card.slug + ' ' + token + ' has no inferred quantity binding'
        );
        guidedSymbols++;
      }
      assert.deepEqual(
        module.ports,
        Metadata.ports[card.slug],
        card.slug + ' uses the declared navigation-only ports'
      );
      assert.deepEqual(
        module.ports.map(({ direction, key, type, unit }) => ({ direction, key, type, unit })),
        [
          { direction: 'input', key: 'stage', type: 'lesson-progress', unit: 'stage' },
          { direction: 'output', key: 'output', type: 'lesson-progress', unit: 'stage' }
        ],
        card.slug + ' never presents explanation progress as a mathematical quantity'
      );
      const final = module.evaluate({ ...p, stage: 3 });
      assert.equal(final.valid, true, card.slug);
      assert.equal(final.outputKind, 'lesson-progress', card.slug);
      assert.equal(final.output, 3, card.slug + ' output is the selected navigation stage');
      assert.equal(
        present.size,
        0,
        card.slug + ' guided scenes do not invent physical quantity marks'
      );
      guided++;
      continue;
    }
    for (const { token } of card.grammar.symbols) {
      const keys = Symbols.keysFor(card.slug, token);
      if (textOnly.has(`${card.slug}:${token}`)) {
        assert.deepEqual(keys, [], `${card.slug} ${token}: should remain text-only`);
        unmapped++;
      } else {
        assert.ok(keys.length > 0, `${card.slug} ${token}: missing authored mapping`);
        for (const key of keys)
          assert.ok(present.has(key), `${card.slug} ${token}: no rendered ${key} mark`);
        mapped++;
      }
    }
  }
  assert.equal(unmapped, textOnly.size);
  assert.ok(mapped > 50);
  assert.equal(
    guided,
    Guides.ids.length,
    'Every guided card is checked without bypassing quantitative-card marker checks'
  );
  assert.ok(guidedSymbols > 0);
});

test('aliases distinguish physical quantities and mathematical roles in each card', () => {
  assert.deepEqual(Symbols.keysFor('function-composition', 'f'), ['function:f']);
  assert.deepEqual(Symbols.keysFor('function-composition', 'g'), ['function:g']);
  assert.deepEqual(Symbols.keysFor('derivative', 'f′(a)'), ['analytic']);
  assert.ok(
    !Symbols.keysFor('derivative', 'f′(a)').includes('output'),
    'The finite secant quotient is not the analytic derivative'
  );
  assert.deepEqual(Symbols.keysFor('fractal-geometry', 'n'), ['completedDepth']);
  assert.deepEqual(Symbols.keysFor('fractal-geometry', 'd'), ['depth']);
  assert.deepEqual(Symbols.keysFor('chaos-theory', 'n'), ['generation']);
  assert.deepEqual(Symbols.keysFor('exponential-change', 'n'), ['time']);
  assert.deepEqual(Symbols.keysFor('chaos-theory', 's'), ['seed']);
  assert.deepEqual(Symbols.keysFor('fractal-geometry', 's'), ['length']);
  assert.deepEqual(Symbols.keysFor('ratio-scale', 's'), ['servings']);
  assert.deepEqual(Symbols.keysFor('wave-interference', 'A'), ['amplitude']);
  assert.deepEqual(Symbols.keysFor('resonance', 'amplitude'), ['output']);
});

test('operators, binders and unobserved random variables do not claim a result mark', () => {
  for (const [slug, token] of [
    ['function-composition', '∘'],
    ['real-logarithm', 'log'],
    ['derivative', 'lim'],
    ['probability', 'X']
  ]) {
    assert.deepEqual(Symbols.keysFor(slug, token), []);
  }
  assert.deepEqual(Symbols.keysFor('probability', 'E[X]'), ['output']);
  assert.deepEqual(Symbols.keysFor('pythagorean-theorem', 'c'), ['output']);
  assert.deepEqual(Symbols.keysFor('graph-theory', 'shortestDistance'), ['output']);
});
