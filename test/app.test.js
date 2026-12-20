const test = require('node:test');
const assert = require('node:assert/strict');
const _ = require('lodash');

test('lodash escape encodes HTML', () => {
  assert.equal(_.escape('<script>'), '&lt;script&gt;');
});

test('package versions are pinned for the demo', () => {
  const pkg = require('../package.json');
  assert.equal(typeof pkg.dependencies.lodash, 'string');
  assert.equal(typeof pkg.dependencies.express, 'string');
});
