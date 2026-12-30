/* The opening sketch is a small, tab-local preview of the real recipe model. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasFirstLesson = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const slug = 'ratio-scale';
  // Every bowl represents one equal portion. Hidden from the accessibility tree
  // because the slider gives the same count, unit and live mass in one reading.
  const bowl = `<svg viewBox="0 0 80 64" focusable="false">
    <ellipse cx="40" cy="56" rx="25" ry="4" fill="#05161b" opacity=".45"/>
    <path d="M26 48v6q14 6 28 0v-6" fill="currentColor" opacity=".8"/>
    <path d="M6 24q3 29 34 29t34-29" fill="currentColor"/>
    <path d="M9 29q7 24 31 24t31-24q-10 14-31 14T9 29" fill="#0e4852" opacity=".32"/>
    <ellipse cx="40" cy="24" rx="34" ry="12" fill="#225460" stroke="currentColor" stroke-width="2.5"/>
    <path d="M10 26q9-7 15-8c5-2 8-10 16-10s12 8 17 9q6 1 12 9c-9 10-49 10-60 0" fill="#f8f2d9"/>
    <path d="M40 8c9 0 11 8 19 10q7 2 11 8c-7 7-26 8-36 7q11-4 16-10z" fill="#e1d5b6"/>
    <path d="M24 23l10-7m6 12 4-4" stroke="#cbbb95" stroke-width="2" stroke-linecap="round"/>
    <path d="M12 36q7 9 23 10" fill="none" stroke="white" stroke-width="1.5" opacity=".5"/>
  </svg>`;

  function create({ models, learningPaths }) {
    const first = learningPaths.get('quantity-and-change')?.steps[0];
    if (first?.slug !== slug)
      return { markup: () => '<h1>Explore mathematics</h1>', mount: () => ({ destroy() {} }) };
    const recipe = models.defaults(slug);
    const base = recipe.baseServings,
      goal = recipe.servings;
    let portions = base;
    function reading() {
      const parameters = { ...recipe, servings: portions };
      const result = models.evaluate(slug, parameters);
      return { parameters, grams: result.output, perPortion: result.perServing };
    }
    function markup(returning) {
      return `<section class="experience-hero first-lesson" aria-labelledby="first-lesson-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="live-dot"></span>Start here · Ratio &amp; scale</p>
          <h1 id="first-lesson-title">Four portions.<br><em>Two more guests.</em></h1>
          <p>Four portions use ${recipe.amount} g of flour. How much for six?</p>
        </div>
        <div class="recipe-studio" role="group" aria-label="Try scaling the recipe">
          <div class="recipe-kicker"><span><i class="live-dot"></i> Live recipe</span><span>${reading().perPortion} g per portion</span></div>
          <output id="demo-value" for="demo-x" aria-live="off">
            <span data-portions></span><span aria-hidden="true">→</span><strong data-mass></strong>
          </output>
          <div class="recipe-bowls" aria-hidden="true">${Array.from({ length: 12 }, () => '<span>' + bowl + '</span>').join('')}</div>
          <div class="recipe-slider">
            <label for="demo-x">Portions</label>
            <input id="demo-x" type="range" min="1" max="12" step="1" value="${portions}" aria-describedby="recipe-hint">
          </div>
          <p id="recipe-hint"></p>
        </div>
        <div class="hero-actions">
          <a class="button" data-first-lesson href="${first.href}">${returning ? 'Return to Ratio &amp; scale' : 'Try a 30-second lesson'} <span aria-hidden="true">→</span></a>
          <a class="text-link" data-choose-path href="#explore/paths">Choose a learning path <span aria-hidden="true">↓</span></a>
        </div>
      </section>`;
    }
    function mount(host, onStart) {
      const slider = host.querySelector('#demo-x'),
        start = host.querySelector('[data-first-lesson]');
      const bowls = host.querySelectorAll('.recipe-bowls span');
      function paint() {
        portions = Number(slider.value);
        const { grams, perPortion } = reading();
        const count = portions + (portions === 1 ? ' portion' : ' portions');
        host.querySelector('[data-portions]').textContent = count;
        host.querySelector('[data-mass]').textContent = grams + ' g';
        slider.setAttribute('aria-valuetext', count + ', ' + grams + ' grams of flour');
        bowls.forEach((node, index) => {
          node.classList.toggle('filled', index < portions);
          node.classList.toggle('extra', index >= base);
        });
        const hint =
          portions === base
            ? 'Move the slider to six portions.'
            : portions === goal
              ? 'Two more portions need ' + (grams - recipe.amount) + ' g more flour.'
              : portions + ' × ' + perPortion + ' g = ' + grams + ' g of flour.';
        host.querySelector('#recipe-hint').textContent = hint;
      }
      function open(event) {
        if (
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        )
          onStart?.(slug, reading().parameters);
      }
      paint();
      slider.addEventListener('input', paint);
      start.addEventListener('click', open);
      return {
        destroy() {
          slider.removeEventListener('input', paint);
          start.removeEventListener('click', open);
        }
      };
    }
    return Object.freeze({ markup, mount });
  }
  return Object.freeze({ create });
});
