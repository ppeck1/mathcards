/* Guided concepts share the host, not invented quantitative simulations. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./local-completion-data.js') : root.AtlasLocalCompletionData);
  if (node) module.exports = api;
  root.AtlasLocalCompletion = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Data) {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  freeze(Data);
  const records = new Map(Data.records.map(r => [r.id, r]));
  const ids = Object.freeze([...records.keys()]);
  const has = id => typeof id === 'string' && records.has(id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown guided concept: ' + id);
    return records.get(id);
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const C = {
    bg: '#10232e',
    ink: '#eef9f0',
    muted: '#aec7cc',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    mint: '#c6f276',
    line: '#44616b'
  };
  const text = (x, y, s, color = C.ink, size = 16, anchor = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${esc(s)}</text>`;
  function lines(s, max = 34) {
    const out = [];
    let line = '';
    for (const word of String(s).split(/\s+/)) {
      if (line && line.length + word.length + 1 > max) {
        out.push(line);
        line = word;
      } else line += (line ? ' ' : '') + word;
    }
    if (line) out.push(line);
    return out;
  }
  function wrapped(x, y, s, max = 34, size = 16, color = C.ink) {
    return lines(s, max)
      .map((line, i) => text(x, y + i * (size + 6), line, color, size))
      .join('');
  }
  const stageLabels = ['Begin with the case', 'Follow the reasoning', 'Read the conclusion'];
  const defaults = id => (get(id), { stage: 1, example: 'case-1' });
  const controls = id => (
    get(id),
    [
      {
        key: 'stage',
        label: 'Explanation stage',
        min: 1,
        max: 3,
        step: 1,
        discrete: true,
        unit: 'stage'
      },
      {
        key: 'example',
        label: 'Worked example',
        type: 'select',
        options: get(id).examples.map((e, i) => ({ value: 'case-' + (i + 1), label: e.title }))
      }
    ]
  );
  function validateParams(id, input = {}) {
    const errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters: {},
        errors: [{ field: 'parameters', message: 'Use this guide’s stage object.' }],
        warnings: []
      };
    for (const key of Object.keys(input))
      if (key !== 'stage' && key !== 'example')
        errors.push({ field: key, message: 'Unknown guide parameter.' });
    const stage = Object.hasOwn(input, 'stage') ? input.stage : 1;
    if (
      typeof stage !== 'number' ||
      !Number.isFinite(stage) ||
      !Number.isInteger(stage) ||
      stage < 1 ||
      stage > 3
    )
      errors.push({ field: 'stage', message: 'Choose explanation stage 1, 2 or 3.' });
    const example = Object.hasOwn(input, 'example') ? input.example : 'case-1';
    if (typeof example !== 'string' || !/^case-[1-5]$/.test(example))
      errors.push({ field: 'example', message: 'Choose one of the five authored examples.' });
    return {
      valid: !errors.length,
      parameters: errors.length ? {} : { stage, example },
      errors,
      warnings: []
    };
  }
  function evaluate(id, input) {
    const c = validateParams(id, input);
    if (!c.valid)
      return {
        ...c,
        status: 'invalid_parameters',
        output: null,
        stage: null,
        outputKind: 'lesson-progress'
      };
    const example = get(id).examples[Number(c.parameters.example.slice(-1)) - 1];
    return {
      ...c,
      status: 'valid',
      output: c.parameters.stage,
      stage: c.parameters.stage,
      outputKind: 'lesson-progress',
      caseTitle: example.title,
      caseQuestion: example.question || '',
      caseGiven: example.inputs,
      caseReason1: example.steps[0].reason,
      caseReason2: example.steps
        .slice(1)
        .map(s => s.reason)
        .join(' '),
      caseExpression1: example.steps[0].expression,
      caseExpression2: example.steps
        .slice(1)
        .map(s => s.expression)
        .join('\n'),
      caseResult: example.result,
      caseInterpretation: example.interpretation
    };
  }
  function canInterpolate(id, a, b) {
    const x = validateParams(id, a),
      y = validateParams(id, b);
    return (
      x.valid &&
      y.valid &&
      x.parameters.stage === y.parameters.stage &&
      x.parameters.example === y.parameters.example
    );
  }
  function specs(id) {
    const r = get(id);
    return {
      title: r.title,
      presentationKind: 'guided',
      interactionHint: 'Choose an example, then follow its reasoning.',
      expression: r.formal,
      axis: 'stage',
      unit: 'stage',
      primaryLabel: 'Explanation stage',
      setting: r.setting,
      limits: r.limits,
      views: ['geometry', 'graph'],
      viewLabels: { geometry: '◈ Worked path', graph: '⌁ Relationships' },
      sweeps: [{ key: 'stage', label: 'Explanation stage', min: 1, max: 3 }],
      canInterpolate: (a, b) => canInterpolate(id, a, b),
      readout(p, result) {
        const s = r.explanation[(result.stage || 1) - 1];
        return {
          expression: stageLabels[(result.stage || 1) - 1],
          stats: [
            {
              label: 'GUIDED INTRODUCTION',
              value: `${result.stage || 1} of 3`,
              note: 'Navigation progress; not a mathematical measurement'
            }
          ],
          insight:
            [result.caseReason1, result.caseReason2, result.caseInterpretation][
              (result.stage || 1) - 1
            ] || s.text
        };
      }
    };
  }
  function frame(id, body, o, description, height = 510, calculation = '') {
    const key = String(o.id || o.slot || id).replace(/[^a-zA-Z0-9_-]/g, '-');
    return `<figure class="visualization-frame guided-concept"><svg class="visual-scene" viewBox="0 0 ${o.compact ? 360 : 760} ${height}" role="img" aria-labelledby="${key}-title ${key}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(description)}</desc><rect width="100%" height="100%" rx="14" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${calculation}${esc(description)}</figcaption></figure>`;
  }
  // The camera measurements belong to each worked example. The stage
  // slider changes what is explained, never the measured disparity.
  function stereoDiagram({ f, B, d, matched }, stage, w) {
    const scale = w / 360,
      x = n => n * scale,
      left = x(32),
      right = x(328);
    const uL = x(207),
      uR = uL - x(38) * d,
      depth = matched && d > 0 ? (f * B) / d : null;
    const row = (y, label, u, color, square = false) =>
      text(x(20), x(y + 5), label, color, x(15)) +
      `<path d="M${x(87)} ${x(y)}H${x(250)}" stroke="${C.line}" stroke-width="2"/>` +
      (square
        ? `<rect x="${u - x(7)}" y="${x(y - 7)}" width="${x(14)}" height="${x(14)}" fill="${color}"/>`
        : `<circle cx="${u}" cy="${x(y)}" r="${x(7)}" fill="${color}"/>`);
    const shown = stage === 3 && depth !== null;
    const bar = shown ? ((right - left) * depth) / 12 : 0;
    const label = !matched
      ? 'Different markers'
      : !d
        ? 'No finite depth'
        : stage === 1
          ? 'Match the marker'
          : stage === 2
            ? 'Divide by the gap'
            : 'Depth = ' + depth;
    return `<g data-stereo-gap="${d}" data-match="${matched}">
      ${row(80, 'Left', uL, C.cyan)}${row(115, 'Right', uR, C.mint, !matched)}
      <path d="M${uR} ${x(106)}V${x(97.5)}H${uL}V${x(89)}" stroke="${C.gold}" stroke-width="${x(2)}" fill="none"/>
      ${text(x(334), x(103), matched ? 'd = ' + d : 'No match', C.gold, x(16), 'end')}
      ${text(x(20), x(153), 'f = ' + f + '   ·   B = ' + B, C.ink, x(16))}
      ${text(x(340), x(153), label, C.gold, x(16), 'end')}
      <rect x="${left}" y="${x(171)}" width="${right - left}" height="${x(12)}" rx="3" fill="#2c4856"/>
      <rect data-depth-bar="" x="${left}" y="${x(171)}" width="${bar}" height="${x(12)}" rx="3" fill="${C.gold}"/>
      <path d="M${x(180)} ${x(167)}v${x(20)}" stroke="${C.ink}" stroke-width="${x(1.5)}"/>
      ${[0, 6, 12].map(n => text(left + ((right - left) * n) / 12, x(205), n === 6 && shown && depth !== 6 ? '6 · first case' : n, C.muted, x(15), 'middle')).join('')}
      ${text(x(180), x(227), 'Depth in length units', C.muted, x(15), 'middle')}
    </g>`;
  }
  function path(id, stage, o, solved) {
    const w = o.compact ? 360 : 760,
      size = o.compact ? 16 : 23;
    const current = [solved.caseReason1, solved.caseReason2, solved.caseInterpretation][stage - 1];
    const expression = [solved.caseExpression1, solved.caseExpression2, solved.caseResult][
      stage - 1
    ];
    const formula =
      stage === 3
        ? esc(expression)
        : (globalThis.AtlasMathDisplay?.formula(expression) ?? esc(expression));
    const example = get(id).examples[Number(solved.parameters.example.slice(-1)) - 1];
    const caption =
      '<span class="guided-expression" data-guide-expression="' +
      stage +
      '">' +
      formula +
      '</span>';
    const labels = example.stereo ? ['Match', 'Calculate', 'Depth'] : ['Given', 'Work', 'Result'];
    let body = '<g aria-label="FOLLOW THE REASONING">';
    for (let i = 0; i < 3; i++) {
      const active = i + 1 === stage,
        x = (w * (i + 0.5)) / 3;
      body += `<g data-story-part="${['input', 'intermediate', 'output'][i]}" data-guide-stage="${i + 1}" opacity="${active ? 1 : 0.85}">
        ${text(x, size * 1.85, labels[i], active ? C.gold : C.ink, size, 'middle')}
        <rect x="${x - w * 0.143}" y="${size * 2.4}" width="${w * 0.286}" height="${size * 0.24}" rx="2" fill="${active ? C.gold : i < stage ? C.cyan : C.line}"/>
      </g>`;
    }
    body += '</g>';
    if (example.stereo) body += stereoDiagram(example.stereo, stage, w);
    const height = Math.ceil(example.stereo ? (w * 240) / 360 : size * 3.25);
    return frame(id, body, o, current, height, caption);
  }
  function relationships(id, stage, o) {
    const r = get(id),
      w = o.compact ? 360 : 760,
      boxW = o.compact ? 314 : 326,
      gap = 30,
      pos = new Map();
    let y = 76;
    let body = text(24, 32, 'HOW THE IDEAS CONNECT', C.mint, 13);
    const columns = o.compact ? 1 : 2;
    for (let i = 0; i < r.diagram.nodes.length; i += columns) {
      const row = r.diagram.nodes.slice(i, i + columns),
        heights = row.map(
          node =>
            26 +
            lines(node.label, o.compact ? 27 : 28).length * 23 +
            lines(node.detail, o.compact ? 29 : 31).length * 20 +
            20
        );
      row.forEach((node, j) =>
        pos.set(node.id, { x: o.compact ? 23 : 24 + j * (boxW + gap), y, w: boxW, h: heights[j] })
      );
      y += Math.max(...heights) + 42;
    }
    for (const e of r.diagram.edges) {
      const a = pos.get(e.from),
        b = pos.get(e.to),
        startX = a.x + a.w / 2,
        startY = a.y + a.h - 20,
        endX = b.x + b.w / 2,
        endY = b.y - 20;
      const edgeKey = esc(e.from + ' ' + e.to);
      if (a.y !== b.y || a === b) {
        const corridor = a.y < b.y ? w - 7 : 7;
        body += `<path data-concept-connection="${edgeKey}" d="M${startX} ${startY} V${startY + 12} H${corridor} V${endY - 12} H${endX} V${endY}" fill="none" stroke="${C.line}" stroke-width="2"/><path d="M${endX - 4} ${endY - 7}L${endX} ${endY}L${endX + 4} ${endY - 7}" fill="none" stroke="${C.cyan}" stroke-width="2"/>`;
      } else {
        const right = a.x < b.x,
          sx = right ? a.x + a.w : a.x,
          ex = right ? b.x : b.x + b.w,
          sy = a.y + a.h / 2 - 20,
          ey = b.y + b.h / 2 - 20,
          middle = (sx + ex) / 2;
        body += `<path data-concept-connection="${edgeKey}" d="M${sx} ${sy} H${middle} V${ey} H${ex}" fill="none" stroke="${C.line}" stroke-width="2"/><path d="M${ex + (right ? -7 : 7)} ${ey - 4}L${ex} ${ey}L${ex + (right ? -7 : 7)} ${ey + 4}" fill="none" stroke="${C.cyan}" stroke-width="2"/>`;
      }
    }
    r.diagram.nodes.forEach(node => {
      const p = pos.get(node.id),
        labelCount = lines(node.label, o.compact ? 27 : 28).length;
      body += `<g data-concept-node="${esc(node.id)}"><rect x="${p.x}" y="${p.y - 20}" width="${p.w}" height="${p.h}" rx="12" fill="#1d3742" stroke="${C.line}"/>${wrapped(p.x + 12, p.y, node.label, o.compact ? 27 : 28, 17, C.cyan)}${wrapped(p.x + 12, p.y + labelCount * 23 + 10, node.detail, o.compact ? 29 : 31, 14, C.muted)}</g>`;
    });
    const labels = new Map(r.diagram.nodes.map(n => [n.id, n.label]));
    for (const e of r.diagram.edges) {
      const sentence = `${labels.get(e.from)} → ${labels.get(e.to)}: ${e.label}`;
      body += `<g data-concept-edge="${esc(e.from + ' ' + e.to)}">${wrapped(24, y, sentence, o.compact ? 31 : 72, 15, C.ink)}</g>`;
      y += lines(sentence, o.compact ? 31 : 72).length * 21 + 16;
    }
    return frame(
      id,
      body,
      o,
      'A relationship map, with labeled edges rather than numerical axes. ' +
        r.diagram.edges
          .map(e => `${labels.get(e.from)} to ${labels.get(e.to)}: ${e.label}.`)
          .join(' '),
      y + 10
    );
  }
  function render(id, input, o = {}) {
    if (!has(id)) return '';
    const r = evaluate(id, input);
    if (!r.valid)
      return frame(
        id,
        text(24, 50, 'Choose explanation stage 1, 2 or 3.', C.gold, 16),
        o,
        'The guide stage is invalid.',
        120
      );
    return o.view === 'graph' ? relationships(id, r.stage, o) : path(id, r.stage, o, r);
  }
  const storyPrefix = 'story:local-completion:';
  const makeStory = r => ({
    id: storyPrefix + r.id,
    slug: r.id,
    scene: r.id + '-guided-scene',
    unit: 'stage',
    title: r.question,
    question: r.question,
    eyebrow: 'A guided concept',
    presentation: {
      guided: true,
      compact: true,
      eyebrow: 'A GUIDED STORY · FOLLOW THE REASONING',
      workLabel: 'Follow the reasoning',
      playLabel: 'Follow stages',
      controlHint: 'Choose an example, then move through its three stages or play them in order.'
    },
    summary: r.meaning,
    context: r.setting,
    variables: [
      {
        key: 'stage',
        label: 'Explanation stage',
        symbol: 'stage',
        min: 1,
        max: 3,
        step: 1,
        discrete: true,
        unit: 'stage'
      }
    ],
    parameters: { stage: 1, example: 'case-1' },
    choices: [
      {
        key: 'example',
        label: 'Choose a worked example',
        options: r.examples.map((e, i) => ({ value: 'case-' + (i + 1), label: e.title }))
      }
    ],
    timeline: { key: 'stage', from: 1, to: 3, durationMs: 24000 },
    steps: r.explanation.map((s, i) => ({
      id: ['input', 'intermediate', 'output'][i],
      from: i / 3,
      to: (i + 1) / 3,
      focus: ['input', 'intermediate', 'output'][i],
      title: stageLabels[i],
      body: ['{{caseReason1}}', '{{caseReason2}}', '{{caseInterpretation}}'][i],
      formula: ['{{caseExpression1}}', '{{caseExpression2}}', '{{caseResult}}'][i],
      focusLabel: stageLabels[i],
      focusDescription: 'Follow the highlighted line of the selected worked example.'
    })),
    calculation: r.explanation.map((s, i) => ({
      role: ['input', 'intermediate', 'output'][i],
      label: stageLabels[i],
      template: ['{{caseExpression1}}', '{{caseExpression2}}', '{{caseResult}}'][i],
      description: 'Read the displayed step under the selected example’s stated inputs.'
    })),
    limits: r.limits,
    assumptions: r.conditions,
    sourceRefs: ['source:local-completion:' + r.id],
    conclusion: r.explanation[2].text,
    conclusionTemplate: '{{caseInterpretation}}'
  });
  // Only the immutable definition is shared. Each player owns its own edits.
  const stories = new Map();
  function forSlug(id) {
    if (!has(id)) return null;
    if (!stories.has(id)) stories.set(id, freeze(makeStory(get(id))));
    return stories.get(id);
  }
  const all = () => ids.map(forSlug);
  function find(id) {
    if (typeof id !== 'string' || !id.startsWith(storyPrefix)) return null;
    return forSlug(id.slice(storyPrefix.length));
  }
  const quantityFor = (id, key) => {
    if (!has(id)) return null;
    if (['stage', 'output'].includes(key))
      return {
        label: 'Explanation stage',
        symbol: 'stage',
        role: key === 'stage' ? 'input' : 'output',
        unit: 'stage',
        description: 'Navigation state only. It is not a computed value of the concept.'
      };
    const roles = {
      caseReason1: 'input',
      caseExpression1: 'input',
      caseGiven: 'input',
      caseReason2: 'intermediate',
      caseExpression2: 'intermediate',
      caseResult: 'output',
      caseInterpretation: 'output'
    };
    return Object.hasOwn(roles, key)
      ? {
          label: 'Worked example',
          role: roles[key],
          description:
            'An authored step of the selected worked example; mathematical assumptions belong to the card.'
        }
      : null;
  };
  const linksFor = id =>
    has(id)
      ? freeze({
          variableKey: 'stage',
          symbol: 'stage',
          variableLabel: 'Explanation stage',
          unit: 'stage',
          effectLabel:
            'Follow the highlighted explanation through the worked path. This is navigation, not a quantitative simulation.',
          steps: ['input', 'intermediate', 'output'].map((focus, i) => ({
            focus,
            label: stageLabels[i],
            description: 'Follow this part of the selected worked example.'
          }))
        })
      : null;
  const previews = Object.freeze({
    has,
    list: () => ids.slice(),
    describe: id =>
      get(id).meaning + ' This is a guided introduction; stage selection changes emphasis only.',
    draw(id) {
      const r = get(id),
        labels = r.diagram.nodes.slice(0, 3).map(n => n.label);
      let out =
        '<g data-preview-quantity="output" data-value="1">' +
        text(22, 31, 'GUIDED CONCEPT · STAGE 1', C.muted, 13) +
        '</g>';
      labels.forEach((s, i) => {
        out += `<rect x="22" y="${48 + i * 43}" width="316" height="34" rx="8" fill="#23414c" stroke="${[C.cyan, C.gold, C.mint][i]}"/>${text(180, 70 + i * 43, s.length > 35 ? s.slice(0, 32) + '…' : s, [C.cyan, C.gold, C.mint][i], 14, 'middle')}`;
      });
      return (
        '<g data-preview-layer="art">' +
        out +
        '</g><g data-preview-layer="caption">' +
        text(180, 216, 'Follow the idea, step by step.', C.ink, 16, 'middle') +
        '</g>'
      );
    }
  });
  return Object.freeze({
    ids,
    has,
    defaults,
    controls,
    validateParams,
    evaluate,
    specs,
    curveValue: () => null,
    canInterpolate,
    render,
    all,
    forSlug,
    find,
    linksFor,
    quantityFor,
    previews
  });
});
