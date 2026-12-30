/* Prediction copy and feedback are presentation data, separate from the model
   and from the controller that owns its parameters and animation. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasExperimentPanel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const escape = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        })[c]
    );
  function feedback(story, prediction) {
    const choice = story.prediction.find(item => item.id === prediction);
    return {
      correct: choice ? choice.id === story.answerId : null,
      explanation: choice?.feedback || story.explanation,
      summary: story.explanation,
      insight: story.insight,
      connection: story.connection || null
    };
  }
  function markup(story, state, outcome = feedback(story, state.prediction)) {
    const complete = state.phase === 'complete',
      connection = outcome.connection;
    const choice = story.prediction.find(item => item.id === state.prediction);
    return (
      '<p class="story-kicker">' +
      escape(story.kicker) +
      '</p><h4>' +
      escape(story.question) +
      '</h4><div class="prediction-choices" role="group" aria-label="Your prediction, optional">' +
      story.prediction
        .map(
          item =>
            '<button type="button" data-prediction="' +
            escape(item.id) +
            '" aria-pressed="' +
            (state.prediction === item.id) +
            '">' +
            escape(item.label) +
            '</button>'
        )
        .join('') +
      '</div><div class="story-actions"><button type="button" class="button story-run">' +
      (state.phase === 'running'
        ? 'Start again'
        : complete
          ? 'Replay this example'
          : 'Try this example') +
      '</button>' +
      (state.hasBackup
        ? '<button type="button" class="button secondary" data-experiment-return>Return to my settings</button>'
        : '') +
      '<span>' +
      (state.phase === 'running'
        ? 'Follow the change in the visual above.'
        : complete
          ? 'Compare the result with your prediction.'
          : state.phase === 'exploring'
            ? 'Your inputs have changed. Replay to test the original example.'
            : 'Choose a prediction, then try the example. Your current settings can be restored.') +
      '</span></div>' +
      (state.notice
        ? '<p class="challenge-notice" role="status">' + escape(state.notice) + '</p>'
        : '') +
      (complete
        ? '<div class="story-result" role="status" tabindex="-1"><span class="result-kicker">' +
          (outcome.correct === null
            ? 'WHAT CHANGED'
            : outcome.correct
              ? 'PREDICTION MATCHED'
              : 'COMPARE YOUR PREDICTION') +
          '</span>' +
          (choice
            ? '<p class="challenge-prediction">Your prediction: <strong>' +
              escape(choice.label) +
              '</strong></p>'
            : '') +
          '<p>' +
          escape(outcome.explanation) +
          '</p>' +
          (connection
            ? '<div class="challenge-connection">' +
              (state.connectionViewLabel
                ? '<p class="challenge-view">Follow this in ' +
                  escape(state.connectionViewLabel) +
                  '.</p>'
                : '') +
              '<p class="challenge-formula" aria-label="Calculation">' +
              escape(connection.formula) +
              '</p><p>' +
              escape(connection.visual) +
              '</p>' +
              (connection.focus?.length
                ? '<button type="button" class="text-link" data-challenge-scene>Show this in ' +
                  escape(state.connectionViewLabel || 'the visual') +
                  ' ↑</button>'
                : '') +
              '</div>'
            : '') +
          '<small>' +
          escape(outcome.insight) +
          '</small>' +
          (connection?.transfer
            ? '<details class="challenge-transfer"' +
              (state.transferOpen ? ' open' : '') +
              '><summary>Try another case</summary><p>' +
              escape(connection.transfer.question) +
              '</p><button type="button" class="button secondary" data-transfer-reveal aria-expanded="' +
              !!state.transferRevealed +
              '">' +
              (state.transferRevealed ? 'Hide reasoning' : 'Reveal reasoning') +
              '</button><p data-transfer-answer' +
              (state.transferRevealed ? '' : ' hidden') +
              '>' +
              escape(connection.transfer.answer) +
              '</p></details>'
            : '') +
          '</div>'
        : '')
    );
  }
  return Object.freeze({ markup, feedback });
});
