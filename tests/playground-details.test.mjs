import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Playground = require('../src/playground.js');
const HTML = 'http://www.w3.org/1999/xhtml',
  SVG = 'http://www.w3.org/2000/svg';
const text = value => ({
  nodeType: 3,
  nodeName: '#text',
  nodeValue: String(value),
  get textContent() {
    return this.nodeValue;
  },
  cloneNode() {
    return text(this.nodeValue);
  }
});
function element(name, attrs = {}, children = [], namespaceURI = HTML) {
  return {
    nodeType: 1,
    nodeName: name,
    namespaceURI,
    childNodes: children,
    attrs: { ...attrs },
    get attributes() {
      return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
    },
    hasAttribute(key) {
      return Object.hasOwn(this.attrs, key);
    },
    getAttribute(key) {
      return this.attrs[key] ?? null;
    },
    setAttribute(key, value) {
      this.attrs[key] = String(value);
    },
    removeAttribute(key) {
      delete this.attrs[key];
    },
    get open() {
      return this.hasAttribute('open');
    },
    set open(value) {
      if (value) this.setAttribute('open', '');
      else this.removeAttribute('open');
    },
    contains() {
      return false;
    },
    append(child) {
      this.childNodes.push(child);
    },
    cloneNode() {
      return element(
        name,
        this.attrs,
        this.childNodes.map(c => c.cloneNode(true)),
        namespaceURI
      );
    }
  };
}
function scene({ optIn = true, open = false, value = 1, namespace = HTML } = {}) {
  return element('DIV', {}, [
    element(
      'DETAILS',
      {
        class: 'duel-decision-data',
        ...(optIn ? { 'data-preserve-open': '' } : {}),
        ...(open ? { open: '' } : {}),
        'data-reading': String(value)
      },
      [element('SUMMARY', {}, [text('Read the decision table')]), element('P', {}, [text(value)])],
      namespace
    )
  ]);
}
function paint(current, next) {
  const before = Object.getOwnPropertyDescriptor(globalThis, 'document');
  globalThis.document = {
    activeElement: null,
    createElement() {
      const node = element('DIV');
      Object.defineProperty(node, 'innerHTML', {
        set() {
          node.childNodes = next.childNodes.map(c => c.cloneNode(true));
        }
      });
      return node;
    }
  };
  try {
    Playground.renderInto(current, 'A new parameter paint');
  } finally {
    if (before) Object.defineProperty(globalThis, 'document', before);
    else delete globalThis.document;
  }
}

test('an opted-in native disclosure stays expanded while parameter values and other attributes update', () => {
  const current = scene(),
    details = current.childNodes[0],
    label = details.childNodes[1].childNodes[0];
  details.open = true;
  details.setAttribute('data-stale', 'remove');
  paint(current, scene({ value: 2 }));
  assert.equal(current.childNodes[0], details, 'Reconciliation retains the native element.');
  assert.equal(details.open, true);
  assert.equal(details.getAttribute('open'), '');
  assert.equal(details.getAttribute('data-reading'), '2');
  assert.equal(details.getAttribute('data-stale'), null);
  assert.equal(label.nodeValue, '2');
  paint(current, scene({ value: 3 }));
  assert.equal(details.open, true);
  assert.equal(label.nodeValue, '3');
});

test('the same opted-in disclosure stays closed after a user closes it, even if later markup has open', () => {
  const current = scene({ open: true }),
    details = current.childNodes[0];
  details.open = false;
  paint(current, scene({ open: true, value: 4 }));
  assert.equal(details.open, false);
  assert.equal(details.getAttribute('open'), null);
  assert.equal(details.getAttribute('data-reading'), '4');
  paint(current, scene({ open: false, value: 5 }));
  assert.equal(details.open, false);
});

test('unmarked disclosures and removed opt-ins continue to obey the rendered markup', () => {
  const current = scene({ optIn: false, open: true }),
    details = current.childNodes[0];
  paint(current, scene({ optIn: false, open: false, value: 2 }));
  assert.equal(details.open, false);
  paint(current, scene({ optIn: false, open: true, value: 3 }));
  assert.equal(details.open, true);
  const opted = scene({ open: true }),
    owned = opted.childNodes[0];
  paint(opted, scene({ optIn: false, open: false, value: 4 }));
  assert.equal(owned.open, false);
  assert.equal(owned.hasAttribute('data-preserve-open'), false);
});

test('the opt-in does not preserve attributes on SVG elements named DETAILS', () => {
  const current = scene({ open: true, namespace: SVG }),
    details = current.childNodes[0];
  paint(current, scene({ open: false, namespace: SVG }));
  assert.equal(details.open, false);
});
