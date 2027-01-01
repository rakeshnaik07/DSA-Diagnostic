const test = require('node:test');
const assert = require('node:assert');
const { computeFlags } = require('../src/services/behaviorFlags');

const names = (features) => computeFlags(features).map((f) => f.flag);

const fastSolve = {
  submissions_before_success: 1,
  runtime_error_count: 0,
  wrong_answer_count: 0,
  compile_failure_count: 0,
  total_session_time: 40000,
  first_run_delay: 10000,
};

test('flags a paste with almost no editing', () => {
  const features = { paste_count: 1, backspace_count: 0, edit_churn_score: 0.2 };
  assert.deepStrictEqual(names(features), ['POSSIBLE_PASTED_SOLUTION']);
});

test('does not flag a paste followed by real editing', () => {
  const features = { paste_count: 1, backspace_count: 20, edit_churn_score: 3 };
  assert.deepStrictEqual(names(features), []);
});

test('flags a very fast, error-free first solve', () => {
  assert.deepStrictEqual(names(fastSolve), ['POSSIBLE_MEMORIZED_SOLUTION']);
});

test('does not flag a solve that takes exactly 60 seconds', () => {
  assert.deepStrictEqual(names({ ...fastSolve, total_session_time: 60000 }), []);
});

test('returns no flags when there is no data', () => {
  assert.deepStrictEqual(computeFlags(), []);
});
