/* The shared story host owns playback, pacing and control state. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./order-structures.js') : root.AtlasOrderStructures);
  if (node) module.exports = api;
  root.AtlasOrderStructuresStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const stories = [
    {
      id: 'story:order-structures:divisibility-lattice',
      slug: 'divisibility-lattice',
      scene: 'divisibility-lattice-order-scene',
      unit: '',
      title:
        'How does another factor of 2 in the first tray change the largest bundle that fits both trays?',
      question:
        'How does another factor of 2 in the first tray change the largest bundle that fits both trays?',
      eyebrow: 'One workshop · a finite order',
      presentation: {
        compact: true,
        sceneReadout: true,
        controlHint:
          'Change one whole prime exponent. Follow the same tray sizes through the formula and the colored nodes.'
      },
      summary:
        'In the divisibility lattice, the meet is the greatest common divisor and the join is the least common multiple. Taking the smaller prime exponent gives the meet; taking the larger gives the join.',
      context:
        'A workshop has 72 identical parts. One tray holds a parts; another holds b parts. A shared bundle must fit a whole number of times inside either tray. Change a prime exponent, then follow the two tray sizes to their greatest common divisor and least common multiple.',
      variables: [
        {
          key: 'aTwos',
          symbol: 'r',
          label: 'Power of 2 in a',
          unit: '',
          min: 0,
          max: 3,
          step: 1,
          discrete: true
        },
        {
          key: 'aThrees',
          symbol: 's',
          label: 'Power of 3 in a',
          unit: '',
          min: 0,
          max: 2,
          step: 1,
          discrete: true
        },
        {
          key: 'bTwos',
          symbol: 'u',
          label: 'Power of 2 in b',
          unit: '',
          min: 0,
          max: 3,
          step: 1,
          discrete: true
        },
        {
          key: 'bThrees',
          symbol: 'v',
          label: 'Power of 3 in b',
          unit: '',
          min: 0,
          max: 2,
          step: 1,
          discrete: true
        }
      ],
      choices: [],
      parameters: {
        aTwos: 2,
        aThrees: 1,
        bTwos: 1,
        bThrees: 2
      },
      goal: { kind: 'exploration' },
      timeline: {
        key: 'aTwos',
        from: 0,
        to: 3,
        durationMs: 18000
      },
      steps: [
        {
          id: 'reference',
          from: 0,
          to: 0.25,
          focus: 'reference',
          title: 'Keep one workshop and one carrier',
          body: 'A workshop has 72 identical parts. One tray holds a parts; another holds b parts. A shared bundle must fit a whole number of times inside either tray. Change a prime exponent, then follow the two tray sizes to their greatest common divisor and least common multiple.',
          formula: '72 = 2^3 × 3^2',
          focusLabel: 'All 12 permitted tray sizes',
          focusDescription:
            'Upward covering edges add one prime factor. Positions express divisibility.'
        },
        {
          id: 'input',
          from: 0.25,
          to: 0.5,
          focus: 'input',
          title: 'Choose the two trays',
          body: 'The first tray uses r={{aTwos}} factors of 2 and s={{aThrees}} factors of 3. The second uses u={{bTwos}} and v={{bThrees}}.',
          formula:
            'a = 2^{{aTwos}} × 3^{{aThrees}} = {{a}}; b = 2^{{bTwos}} × 3^{{bThrees}} = {{b}}',
          focusLabel: 'Choose the two trays',
          focusDescription: 'The four whole exponents determine the two colored input nodes.'
        },
        {
          id: 'intermediate',
          from: 0.5,
          to: 0.75,
          focus: 'intermediate',
          title: 'Keep the shared factors',
          body: 'The common bundle keeps {{meetTwos}} factors of 2 and {{meetThrees}} factors of 3. The gold ring marks its actual divisor value.',
          formula: 'gcd(a,b) = 2^{{meetTwos}} × 3^{{meetThrees}} = {{meet}}',
          focusLabel: 'Keep the shared factors',
          focusDescription: 'Follow the named lattice operation into the marked divisor or image.'
        },
        {
          id: 'output',
          from: 0.75,
          to: 1.0,
          focus: 'output',
          title: 'Read bundle and batch',
          body: 'A bundle of {{output}} divides both tray sizes evenly. The green join at {{join}} is the smallest positive batch that either tray can fill exactly.',
          formula: 'a ∧ b = {{output}}; a ∨ b = {{join}}',
          focusLabel: 'Read bundle and batch',
          focusDescription: 'The current output is the actual gold divisor result.'
        }
      ],
      calculation: [
        {
          role: 'input',
          label: 'Choose the two trays',
          description:
            'The first tray uses r={{aTwos}} factors of 2 and s={{aThrees}} factors of 3. The second uses u={{bTwos}} and v={{bThrees}}.',
          template:
            'a = 2^{{aTwos}} × 3^{{aThrees}} = {{a}}; b = 2^{{bTwos}} × 3^{{bThrees}} = {{b}}'
        },
        {
          role: 'intermediate',
          label: 'Keep the shared factors',
          description:
            'The common bundle keeps {{meetTwos}} factors of 2 and {{meetThrees}} factors of 3. The gold ring marks its actual divisor value.',
          template: 'gcd(a,b) = 2^{{meetTwos}} × 3^{{meetThrees}} = {{meet}}'
        },
        {
          role: 'output',
          label: 'Read bundle and batch',
          description:
            'A bundle of {{output}} divides both tray sizes evenly. The green join at {{join}} is the smallest positive batch that either tray can fill exactly.',
          template: 'a ∧ b = {{output}}; a ∨ b = {{join}}'
        }
      ],
      assumptions: [
        'The carrier is exactly the 12 positive divisors of 72. Exponents of 2 are whole numbers from 0 to 3; exponents of 3 are whole numbers from 0 to 2. Meet and join use divisibility order. Diagram height counts prime factors with multiplicity, not numerical magnitude. This example is finite; no general solver for arbitrary lattices is supplied.'
      ],
      sourceRefs: [
        'source:order-structures:divisibility-lattice',
        'source:order-structures:pixley-gcd-lcm'
      ],
      conclusion: 'Both lattice operations preserve their explicit divisor meanings.',
      conclusionTemplate:
        'The largest common bundle size is {{output}}. Each extra factor of 2 doubles it only until the first tray has as many twos as the second.'
    },
    {
      id: 'story:order-structures:lattice-projection',
      slug: 'lattice-projection',
      scene: 'lattice-projection-order-scene',
      unit: '',
      title:
        'How does the power of 2 in the first tray change its simplified label and the common label?',
      question:
        'How does the power of 2 in the first tray change its simplified label and the common label?',
      eyebrow: 'One workshop · a finite order',
      presentation: {
        compact: true,
        sceneReadout: true,
        controlHint:
          'Change one whole prime exponent. Follow the same tray sizes through the formula and the colored nodes.'
      },
      summary:
        'This coordinate projection is a lattice homomorphism: it preserves greatest common divisors and least common multiples. Its fibers group three source values under each power-of-two label, so preserving the lattice operations does not preserve every distinction.',
      context:
        'The workshop adds a simplified label to every tray size. It keeps the power-of-two part and removes the power-of-three part. A 12-part tray and a 4-part tray therefore get the same label. Follow the common bundle before and after labeling; check the batch-size join as well.',
      variables: [
        {
          key: 'aTwos',
          symbol: 'r',
          label: 'Power of 2 in a',
          unit: '',
          min: 0,
          max: 3,
          step: 1,
          discrete: true
        },
        {
          key: 'aThrees',
          symbol: 's',
          label: 'Power of 3 in a',
          unit: '',
          min: 0,
          max: 2,
          step: 1,
          discrete: true
        },
        {
          key: 'bTwos',
          symbol: 'u',
          label: 'Power of 2 in b',
          unit: '',
          min: 0,
          max: 3,
          step: 1,
          discrete: true
        },
        {
          key: 'bThrees',
          symbol: 'v',
          label: 'Power of 3 in b',
          unit: '',
          min: 0,
          max: 2,
          step: 1,
          discrete: true
        }
      ],
      choices: [],
      parameters: {
        aTwos: 2,
        aThrees: 1,
        bTwos: 1,
        bThrees: 2
      },
      goal: { kind: 'exploration' },
      timeline: {
        key: 'aTwos',
        from: 0,
        to: 3,
        durationMs: 18000
      },
      steps: [
        {
          id: 'reference',
          from: 0,
          to: 0.25,
          focus: 'reference',
          title: 'Keep one workshop and one carrier',
          body: 'The workshop adds a simplified label to every tray size. It keeps the power-of-two part and removes the power-of-three part. A 12-part tray and a 4-part tray therefore get the same label. Follow the common bundle before and after labeling; check the batch-size join as well.',
          formula: '72 = 2^3 × 3^2',
          focusLabel: 'All 12 permitted tray sizes',
          focusDescription:
            'Upward covering edges add one prime factor. Positions express divisibility.'
        },
        {
          id: 'input',
          from: 0.25,
          to: 0.5,
          focus: 'input',
          title: 'Choose the two trays',
          body: 'The first tray uses r={{aTwos}} factors of 2 and s={{aThrees}} factors of 3. The second uses u={{bTwos}} and v={{bThrees}}.',
          formula:
            'a = 2^{{aTwos}} × 3^{{aThrees}} = {{a}}; b = 2^{{bTwos}} × 3^{{bThrees}} = {{b}}',
          focusLabel: 'Choose the two trays',
          focusDescription: 'The four whole exponents determine the two colored input nodes.'
        },
        {
          id: 'intermediate',
          from: 0.5,
          to: 0.75,
          focus: 'intermediate',
          title: 'Keep just the twos',
          body: 'The labels are φ(a)={{projectedA}} and φ(b)={{projectedB}}. Moving a power of 3 changes a source tray without changing its label.',
          formula: 'φ(a) = {{projectedA}}; φ(b) = {{projectedB}}; gcd(a,b) = {{meet}}',
          focusLabel: 'Keep just the twos',
          focusDescription: 'Follow the named lattice operation into the marked divisor or image.'
        },
        {
          id: 'output',
          from: 0.75,
          to: 1.0,
          focus: 'output',
          title: 'Follow both routes',
          body: 'Take the common bundle first or label the trays first: both routes give {{output}}. The join also agrees at {{projectedJoin}}.',
          formula:
            'φ(gcd(a,b)) = {{projectedMeet}} = gcd({{projectedA}},{{projectedB}}); φ(lcm(a,b)) = {{projectedJoin}}',
          focusLabel: 'Follow both routes',
          focusDescription: 'The current output is the actual gold divisor result.'
        }
      ],
      calculation: [
        {
          role: 'input',
          label: 'Choose the two trays',
          description:
            'The first tray uses r={{aTwos}} factors of 2 and s={{aThrees}} factors of 3. The second uses u={{bTwos}} and v={{bThrees}}.',
          template:
            'a = 2^{{aTwos}} × 3^{{aThrees}} = {{a}}; b = 2^{{bTwos}} × 3^{{bThrees}} = {{b}}'
        },
        {
          role: 'intermediate',
          label: 'Keep just the twos',
          description:
            'The labels are φ(a)={{projectedA}} and φ(b)={{projectedB}}. Moving a power of 3 changes a source tray without changing its label.',
          template: 'φ(a) = {{projectedA}}; φ(b) = {{projectedB}}; gcd(a,b) = {{meet}}'
        },
        {
          role: 'output',
          label: 'Follow both routes',
          description:
            'Take the common bundle first or label the trays first: both routes give {{output}}. The join also agrees at {{projectedJoin}}.',
          template:
            'φ(gcd(a,b)) = {{projectedMeet}} = gcd({{projectedA}},{{projectedB}}); φ(lcm(a,b)) = {{projectedJoin}}'
        }
      ],
      assumptions: [
        'The carrier is exactly the 12 positive divisors of 72. Exponents of 2 are whole numbers from 0 to 3; exponents of 3 are whole numbers from 0 to 2. Meet and join use divisibility order. Diagram height counts prime factors with multiplicity, not numerical magnitude. This example is finite; no general solver for arbitrary lattices is supplied.'
      ],
      sourceRefs: [
        'source:order-structures:lattice-projection',
        'source:order-structures:pixley-gcd-lcm',
        'source:order-structures:mathlib-projection'
      ],
      conclusion: 'Both routes agree even though each label forgets the source power of 3.',
      conclusionTemplate:
        'The first label is {{projectedA}} and the common label is {{output}}. Another factor of 2 doubles the first label. The common label stops growing at the second label, {{projectedB}}.'
    }
  ];
  const quantities = {},
    links = {};
  for (const story of stories) {
    quantities[story.slug] = Object.fromEntries(
      M.controls(story.slug).map(f => [
        f.key,
        {
          label: f.label,
          role: 'input',
          unit: '',
          description: 'The whole exponent of its named prime in this tray size.'
        }
      ])
    );
    for (const [key, label] of Object.entries({
      a: 'First tray size',
      b: 'Second tray size',
      meet: 'Greatest common divisor',
      join: 'Least common multiple',
      meetTwos: 'Power of 2 in the meet',
      meetThrees: 'Power of 3 in the meet',
      joinTwos: 'Power of 2 in the join',
      joinThrees: 'Power of 3 in the join',
      projectedA: 'Power-of-two label of the first tray',
      projectedB: 'Power-of-two label of the second tray',
      projectedMeet: 'Label after taking the source meet',
      projectedJoin: 'Label after taking the source join',
      meetAfterProjection: 'Meet after labeling both trays',
      joinAfterProjection: 'Join after labeling both trays',
      output: 'Primary displayed divisor result'
    }))
      quantities[story.slug][key] = {
        label,
        role: key === 'output' ? 'output' : 'intermediate',
        unit: '',
        description: label + ' in the fixed divisor lattice of 72.'
      };
    links[story.slug] = {
      variableKey: 'aTwos',
      symbol: 'r',
      variableLabel: story.variables[0].label,
      unit: '',
      effectLabel: story.summary,
      steps: story.steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
  }
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  freeze({ stories, quantities, links });
  return Object.freeze({
    all: () => stories.slice(),
    forSlug: slug => stories.find(s => s.slug === slug) || null,
    find: id => stories.find(s => s.id === id) || null,
    linksFor: slug => (Object.hasOwn(links, slug) ? links[slug] : null),
    quantityFor: (slug, key) =>
      Object.hasOwn(quantities, slug) && Object.hasOwn(quantities[slug], key)
        ? quantities[slug][key]
        : null
  });
});
