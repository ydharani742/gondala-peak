'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const references = [...html.matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g)]
  .map(match => match[1])
  .filter(reference => !/^(?:https?:)?\/\//.test(reference));

const missing = references.filter(reference => !fs.existsSync(path.join(root, reference)));
if (missing.length > 0) {
  console.error(`Missing local assets: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`Checked ${references.length} local assets.`);
}
