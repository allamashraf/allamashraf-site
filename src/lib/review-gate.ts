// Illustrative policy evaluator; no AI inference, network, storage or external action.
export type GateInput = {
  evidence: boolean;
  sensitive: boolean;
  external: boolean;
  approved: boolean;
};

export function evaluateReviewGate({ evidence, sensitive, external, approved }: GateInput) {
  if (sensitive) return { decision: 'Redact first', reason: 'Remove sensitive material before review.' };
  if (!evidence) return { decision: 'Hold for evidence', reason: 'Verify the source before relying on the output.' };
  if (external && !approved)
    return { decision: 'Hold for approval', reason: 'A human must authorise the external action.' };
  if (external)
    return {
      decision: 'Eligible for action review',
      reason: 'Evidence and approval are present; nothing is executed.',
    };
  return { decision: 'Ready for human review', reason: 'Evidence is present and no external action is requested.' };
}
