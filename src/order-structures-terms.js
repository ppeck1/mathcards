/* Original scoped reference readers; the build derives actual lesson links. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasOrderStructuresTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    entries: [
      {
        id: 'order-structures-divisibility-lattice-concept',
        title: 'Divisibility: a lattice of packing sizes',
        category: 'sets',
        definition:
          'In the divisibility lattice, the meet is the greatest common divisor and the join is the least common multiple. Taking the smaller prime exponent gives the meet; taking the larger gives the join.',
        example: 'a ∧ b = gcd(a,b); a ∨ b = lcm(a,b)',
        readAs: 'Divisibility: a lattice of packing sizes',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['Divisibility: a lattice of packing sizes'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-exponent-r',
        title: 'Power of 2 in a',
        category: 'card-notation',
        definition:
          'Power of 2 in a is a whole prime exponent. It ranges from zero to 3. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'r = 2',
        readAs: 'Power of 2 in a',
        symbols: ['r'],
        tokens: ['r'],
        mathSymbols: ['r'],
        lookupAliases: [],
        wordMatches: ['Power of 2 in a'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-exponent-s',
        title: 'Power of 3 in a',
        category: 'card-notation',
        definition:
          'Power of 3 in a is a whole prime exponent. It ranges from zero to 2. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 's = 1',
        readAs: 'Power of 3 in a',
        symbols: ['s'],
        tokens: ['s'],
        mathSymbols: ['s'],
        lookupAliases: [],
        wordMatches: ['Power of 3 in a'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-exponent-u',
        title: 'Power of 2 in b',
        category: 'card-notation',
        definition:
          'Power of 2 in b is a whole prime exponent. It ranges from zero to 3. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'u = 1',
        readAs: 'Power of 2 in b',
        symbols: ['u'],
        tokens: ['u'],
        mathSymbols: ['u'],
        lookupAliases: [],
        wordMatches: ['Power of 2 in b'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-exponent-v',
        title: 'Power of 3 in b',
        category: 'card-notation',
        definition:
          'Power of 3 in b is a whole prime exponent. It ranges from zero to 2. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'v = 2',
        readAs: 'Power of 3 in b',
        symbols: ['v'],
        tokens: ['v'],
        mathSymbols: ['v'],
        lookupAliases: [],
        wordMatches: ['Power of 3 in b'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-size-a',
        title: 'First tray size',
        category: 'card-notation',
        definition:
          'In this card a is a positive divisor of 72 represented by the first two prime exponents. Tray sizes are counts used in a mathematical divisibility order.',
        example: 'a = 12',
        readAs: 'First tray size',
        symbols: ['a'],
        tokens: ['a'],
        mathSymbols: ['a'],
        lookupAliases: [],
        wordMatches: [],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-size-b',
        title: 'Second tray size',
        category: 'card-notation',
        definition:
          'In this card b is a positive divisor of 72 represented by the second two prime exponents. Tray sizes are counts used in a mathematical divisibility order.',
        example: 'b = 18',
        readAs: 'Second tray size',
        symbols: ['b'],
        tokens: ['b'],
        mathSymbols: ['b'],
        lookupAliases: [],
        wordMatches: [],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-divisibility-lattice-meet',
        title: 'Meet in the divisor lattice',
        category: 'card-notation',
        definition:
          'The greatest common divisor is the largest positive bundle size dividing both tray sizes. Greatest refers to divisibility order; it is also the largest numerical common divisor here.',
        example: 'gcd(12,18) = 6',
        readAs: 'Meet in the divisor lattice',
        symbols: ['∧', 'gcd'],
        tokens: ['\\wedge', '\\gcd', '∧', 'gcd'],
        mathSymbols: ['\\wedge', '\\gcd', '∧', 'gcd'],
        lookupAliases: ['\\wedge', '\\gcd'],
        wordMatches: ['greatest common divisor', 'meet'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: [],
        callableHeads: ['gcd']
      },
      {
        id: 'order-structures-divisibility-lattice-join',
        title: 'Join in the divisor lattice',
        category: 'card-notation',
        definition:
          'The least common multiple is the smallest positive batch divisible by both tray sizes. It remains a divisor of 72.',
        example: 'lcm(12,18) = 36',
        readAs: 'Join in the divisor lattice',
        symbols: ['∨', 'lcm'],
        tokens: ['\\vee', '∨', 'lcm'],
        mathSymbols: ['\\vee', '∨', 'lcm'],
        lookupAliases: ['\\vee'],
        wordMatches: ['least common multiple', 'join'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: [],
        callableHeads: ['lcm']
      },
      {
        id: 'order-structures-divisibility-lattice-minimum',
        title: 'Smaller prime exponent',
        category: 'card-notation',
        definition:
          'Minimum selects the smaller of two prime exponents. Applied separately to twos and threes, it gives the greatest common divisor.',
        example: 'min(2,1) = 1',
        readAs: 'Smaller prime exponent',
        symbols: ['min'],
        tokens: ['\\min', 'min'],
        mathSymbols: ['\\min', 'min'],
        lookupAliases: ['\\min'],
        wordMatches: ['smaller prime exponent'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: [],
        callableHeads: ['min']
      },
      {
        id: 'order-structures-divisibility-lattice-maximum',
        title: 'Larger prime exponent',
        category: 'card-notation',
        definition:
          'Maximum selects the larger of two prime exponents. Applied separately to twos and threes, it gives the least common multiple.',
        example: 'max(2,1) = 2',
        readAs: 'Larger prime exponent',
        symbols: ['max'],
        tokens: ['\\max', 'max'],
        mathSymbols: ['\\max', 'max'],
        lookupAliases: ['\\max'],
        wordMatches: ['larger prime exponent'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: [],
        callableHeads: ['max']
      },
      {
        id: 'order-structures-divisibility-lattice-hasse',
        title: 'Hasse diagram of divisors',
        category: 'sets',
        definition:
          'A Hasse diagram draws only covering pairs in the order. In this finite carrier an upward edge multiplies by 2 or 3; height counts prime factors with multiplicity, not divisor magnitude.',
        example: 'The upward edge from 6 to 12 multiplies by 2.',
        readAs: 'Hasse diagram of divisors',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['Hasse diagram', 'covering pairs', 'prime factors with multiplicity'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_divisibility',
          'order_structures_pixley_background'
        ],
        grammarCards: ['divisibility-lattice'],
        formulaCards: ['divisibility-lattice'],
        definitionCards: ['divisibility-lattice'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-concept',
        title: 'A lattice projection that keeps the twos',
        category: 'sets',
        definition:
          'This coordinate projection is a lattice homomorphism: it preserves greatest common divisors and least common multiples. Its fibers group three source values under each power-of-two label, so preserving the lattice operations does not preserve every distinction.',
        example: 'φ(a ∧ b) = φ(a) ∧ φ(b)',
        readAs: 'A lattice projection that keeps the twos',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['A lattice projection that keeps the twos'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-exponent-r',
        title: 'Power of 2 in a',
        category: 'card-notation',
        definition:
          'Power of 2 in a is a whole prime exponent. It ranges from zero to 3. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'r = 2',
        readAs: 'Power of 2 in a',
        symbols: ['r'],
        tokens: ['r'],
        mathSymbols: ['r'],
        lookupAliases: [],
        wordMatches: ['Power of 2 in a'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-exponent-s',
        title: 'Power of 3 in a',
        category: 'card-notation',
        definition:
          'Power of 3 in a is a whole prime exponent. It ranges from zero to 2. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 's = 1',
        readAs: 'Power of 3 in a',
        symbols: ['s'],
        tokens: ['s'],
        mathSymbols: ['s'],
        lookupAliases: [],
        wordMatches: ['Power of 3 in a'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-exponent-u',
        title: 'Power of 2 in b',
        category: 'card-notation',
        definition:
          'Power of 2 in b is a whole prime exponent. It ranges from zero to 3. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'u = 1',
        readAs: 'Power of 2 in b',
        symbols: ['u'],
        tokens: ['u'],
        mathSymbols: ['u'],
        lookupAliases: [],
        wordMatches: ['Power of 2 in b'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-exponent-v',
        title: 'Power of 3 in b',
        category: 'card-notation',
        definition:
          'Power of 3 in b is a whole prime exponent. It ranges from zero to 2. Increasing it by one multiplies its tray size by the named prime; it is not an array position.',
        example: 'v = 2',
        readAs: 'Power of 3 in b',
        symbols: ['v'],
        tokens: ['v'],
        mathSymbols: ['v'],
        lookupAliases: [],
        wordMatches: ['Power of 3 in b'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-size-a',
        title: 'First tray size',
        category: 'card-notation',
        definition:
          'In this card a is a positive divisor of 72 represented by the first two prime exponents. Tray sizes are counts used in a mathematical divisibility order.',
        example: 'a = 12',
        readAs: 'First tray size',
        symbols: ['a'],
        tokens: ['a'],
        mathSymbols: ['a'],
        lookupAliases: [],
        wordMatches: [],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-size-b',
        title: 'Second tray size',
        category: 'card-notation',
        definition:
          'In this card b is a positive divisor of 72 represented by the second two prime exponents. Tray sizes are counts used in a mathematical divisibility order.',
        example: 'b = 18',
        readAs: 'Second tray size',
        symbols: ['b'],
        tokens: ['b'],
        mathSymbols: ['b'],
        lookupAliases: [],
        wordMatches: [],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-meet',
        title: 'Meet in the divisor lattice',
        category: 'card-notation',
        definition:
          'The greatest common divisor is the largest positive bundle size dividing both tray sizes. Greatest refers to divisibility order; it is also the largest numerical common divisor here.',
        example: 'gcd(12,18) = 6',
        readAs: 'Meet in the divisor lattice',
        symbols: ['∧', 'gcd'],
        tokens: ['\\wedge', '\\gcd', '∧', 'gcd'],
        mathSymbols: ['\\wedge', '\\gcd', '∧', 'gcd'],
        lookupAliases: ['\\wedge', '\\gcd'],
        wordMatches: ['greatest common divisor', 'meet'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['gcd']
      },
      {
        id: 'order-structures-lattice-projection-join',
        title: 'Join in the divisor lattice',
        category: 'card-notation',
        definition:
          'The least common multiple is the smallest positive batch divisible by both tray sizes. It remains a divisor of 72.',
        example: 'lcm(12,18) = 36',
        readAs: 'Join in the divisor lattice',
        symbols: ['∨', 'lcm'],
        tokens: ['\\vee', '∨', 'lcm'],
        mathSymbols: ['\\vee', '∨', 'lcm'],
        lookupAliases: ['\\vee'],
        wordMatches: ['least common multiple', 'join'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['lcm']
      },
      {
        id: 'order-structures-lattice-projection-minimum',
        title: 'Smaller prime exponent',
        category: 'card-notation',
        definition:
          'Minimum selects the smaller of two prime exponents. Applied separately to twos and threes, it gives the greatest common divisor.',
        example: 'min(2,1) = 1',
        readAs: 'Smaller prime exponent',
        symbols: ['min'],
        tokens: ['\\min', 'min'],
        mathSymbols: ['\\min', 'min'],
        lookupAliases: ['\\min'],
        wordMatches: ['smaller prime exponent'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['min']
      },
      {
        id: 'order-structures-lattice-projection-maximum',
        title: 'Larger prime exponent',
        category: 'card-notation',
        definition:
          'Maximum selects the larger of two prime exponents. Applied separately to twos and threes, it gives the least common multiple.',
        example: 'max(2,1) = 2',
        readAs: 'Larger prime exponent',
        symbols: ['max'],
        tokens: ['\\max', 'max'],
        mathSymbols: ['\\max', 'max'],
        lookupAliases: ['\\max'],
        wordMatches: ['larger prime exponent'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['max']
      },
      {
        id: 'order-structures-lattice-projection-hasse',
        title: 'Hasse diagram of divisors',
        category: 'sets',
        definition:
          'A Hasse diagram draws only covering pairs in the order. In this finite carrier an upward edge multiplies by 2 or 3; height counts prime factors with multiplicity, not divisor magnitude.',
        example: 'The upward edge from 6 to 12 multiplies by 2.',
        readAs: 'Hasse diagram of divisors',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['Hasse diagram', 'covering pairs', 'prime factors with multiplicity'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-phi',
        title: 'Power-of-two lattice projection',
        category: 'card-notation',
        definition:
          'The function φ removes all powers of 3 from a positive divisor of 72 and keeps its power-of-two part. It maps onto the chain 1, 2, 4, 8.',
        example: 'φ(12) = 4',
        readAs: 'Power-of-two lattice projection',
        symbols: ['φ'],
        tokens: ['\\phi', 'φ'],
        mathSymbols: ['\\phi', 'φ'],
        lookupAliases: ['\\phi'],
        wordMatches: ['coordinate projection', 'lattice projection'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['φ', '\\phi']
      },
      {
        id: 'order-structures-lattice-projection-valuation',
        title: 'Exponent of 2 in a divisor',
        category: 'card-notation',
        definition:
          'The value ν₂(d) is the number of factors of 2 in the prime factorization of the positive divisor d. The subscript 2 names the prime, rather than a position in an array.',
        example: 'ν₂(12) = 2',
        readAs: 'Exponent of 2 in a divisor',
        symbols: ['ν₂'],
        tokens: ['\\nu_2', 'ν₂'],
        mathSymbols: ['\\nu_2', 'ν₂'],
        lookupAliases: ['\\nu_2'],
        wordMatches: ['power-of-two part'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: [],
        callableHeads: ['ν₂', '\\nu_2']
      },
      {
        id: 'order-structures-lattice-projection-divisor',
        title: 'A divisor being projected',
        category: 'card-notation',
        definition:
          'The placeholder d ranges over the 12 positive divisors of 72. It names an argument of the projection, rather than a fifth control.',
        example: 'φ(d) = 2^ν₂(d)',
        readAs: 'A divisor being projected',
        symbols: ['d'],
        tokens: ['d'],
        mathSymbols: ['d'],
        lookupAliases: [],
        wordMatches: [],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-fiber',
        title: 'Fiber of a lattice projection',
        category: 'sets',
        definition:
          'A fiber is the set of source values with the same image. Here 4, 12 and 36 form the fiber over 4, because all have power-of-two label 4.',
        example: 'φ(4) = φ(12) = φ(36) = 4',
        readAs: 'Fiber of a lattice projection',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['fiber', 'fibers'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      },
      {
        id: 'order-structures-lattice-projection-homomorphism',
        title: 'Operation-preserving lattice map',
        category: 'sets',
        definition:
          'A lattice homomorphism preserves binary meet and binary join. This particular map also preserves the source and target endpoints; endpoint preservation is checked separately.',
        example: 'φ(a ∧ b) = φ(a) ∧ φ(b)',
        readAs: 'Operation-preserving lattice map',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        lookupAliases: [],
        wordMatches: ['lattice homomorphism', 'lattice operations'],
        aliases: [],
        sourceKeys: [
          'order_structures_original_projection',
          'order_structures_pixley_background',
          'order_structures_projection_background'
        ],
        grammarCards: ['lattice-projection'],
        formulaCards: ['lattice-projection'],
        definitionCards: ['lattice-projection'],
        relatedIds: []
      }
    ],
    sources: {
      order_structures_original_divisibility: {
        title: 'Mathcards original Divisibility: a lattice of packing sizes',
        url: '',
        kind: 'original-offline',
        locator: 'content/cards/divisibility-lattice.json',
        verification: 'unverified-offline',
        note: 'Original 72-part workshop, examples and diagrams; independent mathematical and teaching review remains pending. No textbook exercise or image is copied.'
      },
      order_structures_original_projection: {
        title: 'Mathcards original A lattice projection that keeps the twos',
        url: '',
        kind: 'original-offline',
        locator: 'content/cards/lattice-projection.json',
        verification: 'unverified-offline',
        note: 'Original 72-part workshop, examples and diagrams; independent mathematical and teaching review remains pending. No textbook exercise or image is copied.'
      },
      order_structures_pixley_background: {
        title: 'A. F. Pixley, Topics in Discrete Mathematics, §2.2 Theorem 2.2.1',
        url: 'https://math.hmc.edu/pixley/wp-content/uploads/sites/16/2019/10/Topics_in_Discrete_Math.pdf',
        kind: 'open-textbook',
        verification:
          'checked-online 2026-11-30 for divisor-order gcd/lcm and exponent min/max only',
        note: 'Author-hosted Harvey Mudd College text, printed pp59–60. This supports the underlying definitions, not independent review of these original lessons or any Grätzer edition.'
      },
      order_structures_projection_background: {
        title: 'Mathlib, LatticeHom.fst: natural product-lattice projection',
        url: 'https://leanprover-community.github.io/mathlib4_docs/Mathlib/Order/Hom/Lattice.html#LatticeHom.fst',
        kind: 'formal-library-documentation',
        verification:
          'checked-online 2026-11-30 for the product projection and binary meet/join preservation only',
        note: 'Official formal-library documentation. The concrete divisor carrier and workshop map are original specializations, not a copied formal proof or an exact-edition book citation.'
      }
    }
  };
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  return freeze(data);
});
