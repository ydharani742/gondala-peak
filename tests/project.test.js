'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('the game document declares a responsive viewport', () => {
  assert.match(html, /<meta name="viewport" content="width=device-width/);
});

test('the game canvas has an accessible label', () => {
  assert.match(html, /<canvas[^>]+aria-label=/);
});

test('all local script and stylesheet references exist', () => {
  const references = [...html.matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g)]
    .map(match => match[1])
    .filter(reference => !/^(?:https?:)?\/\//.test(reference));

  assert.ok(references.length > 0);
  for (const reference of references) {
    assert.ok(fs.existsSync(path.join(root, reference)), `${reference} should exist`);
  }
});
