const assert = require('node:assert/strict');
const model = require('./model');
assert.equal(model(false),0.25); assert.equal(model(true),1);
