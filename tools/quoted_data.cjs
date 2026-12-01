/* Quote original JSON text for an eager JSON.parse projection in classic scripts. */
'use strict';
const escapes = {
  '&': '\\u0026',
  '<': '\\u003c',
  '>': '\\u003e',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029'
};
function quoteJSONText(text) {
  if (typeof text !== 'string') throw new TypeError('A prepared projection needs JSON text.');
  return JSON.stringify(text).replace(/[&<>\u2028\u2029]/g, character => escapes[character]);
}
module.exports = Object.freeze({ quoteJSONText });
