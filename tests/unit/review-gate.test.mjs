import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateReviewGate } from '../../src/lib/review-gate.ts';

test('all combinations respect privacy, evidence, approval and human review in that order', () => {
  for (const evidence of [false, true]) {
    for (const sensitive of [false, true]) {
      for (const external of [false, true]) {
        for (const approved of [false, true]) {
          const result = evaluateReviewGate({ evidence, sensitive, external, approved });
          const expected = sensitive
            ? 'Redact first'
            : !evidence
              ? 'Hold for evidence'
              : external
                ? approved
                  ? 'Eligible for action review'
                  : 'Hold for approval'
                : 'Ready for human review';
          assert.equal(result.decision, expected);
          assert.ok(result.reason.length > 0);
        }
      }
    }
  }
});
