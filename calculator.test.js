const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateAttendance, validateAttendanceInput } = require('./calculator.js');

test('calculates the 75% boundary and bunk counts', function () {
  assert.deepEqual(calculateAttendance(40, 30), {
    percentage: 75,
    safeBunks: 0,
    classesToAttend: 0
  });
  assert.equal(calculateAttendance(40, 31).safeBunks, 1);
  assert.equal(calculateAttendance(40, 32).safeBunks, 2);
});

test('calculates consecutive classes needed to recover to 75%', function () {
  assert.equal(calculateAttendance(40, 20).classesToAttend, 40);
  assert.equal(calculateAttendance(40, 29).classesToAttend, 4);
});

test('validates empty, negative, fractional, and impossible totals', function () {
  assert.equal(validateAttendanceInput('', '0').valid, false);
  assert.equal(validateAttendanceInput('10', '-1').valid, false);
  assert.equal(validateAttendanceInput('10.5', '4').valid, false);
  assert.equal(validateAttendanceInput('10', '11').valid, false);
  assert.deepEqual(validateAttendanceInput('40', '30'), {
    valid: true,
    total: 40,
    attended: 30
  });
});

test('handles no classes held without dividing by zero', function () {
  assert.deepEqual(calculateAttendance(0, 0), {
    percentage: null,
    safeBunks: null,
    classesToAttend: null
  });
});
