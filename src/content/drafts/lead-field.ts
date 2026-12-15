// Shared alias for the approved mobile demo and the review-only draft route.
import { systemsPlayground } from '../systems-playground';

export const leadField = {
  ...systemsPlayground,
  draftBanner: 'Review build · proposed copy · not for publication',
  scorer: {
    ...systemsPlayground.scorer,
    // Preserve the previously approved mobile experience copy.
    messageLabel: 'Lead message, in Arabic or English',
    route: 'Route this lead',
    scoreLabel: 'Score',
    rulesHeading: 'Rules',
    noScript: 'The scorer runs in your browser and needs JavaScript. The rules and one worked example are below.',
  },
};
