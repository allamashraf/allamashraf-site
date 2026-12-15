// Proposed copy for the public Systems Playground. Allam must approve wording before merge.
export const systemsPlayground = {
  status: 'PROPOSED' as const,
  draftBanner: 'Review build · proposed copy · not for publication',
  eyebrow: 'Systems Playground / Lead operations',
  title: 'Lead Operations Simulator',
  intro:
    'Run a fictional enquiry through transparent scoring rules. Change the inputs, inspect every rule, and see an illustrative priority and rep assignment.',
  metaDescription:
    'Explore a browser-only lead scoring and routing demo with fictional enquiries, transparent rules and no live CRM connection.',
  notice: 'Rule-based simulation · fictional data · no live CRM or messaging',
  stage: {
    gate: 'Scoring gate',
    illustrative: 'Illustrative · fictional data',
    description:
      'A diagram of fictional enquiries entering a scoring gate and splitting into Hot, Warm and Cold priority lanes.',
  },
  scorer: {
    heading: 'Build and route a lead',
    messageLabel: 'Enquiry message (Arabic or English)',
    examplesLabel: 'Try a sample',
    examples: [
      { label: 'Arabic', text: 'عايز أعمل معاينة النهارده وأعرف التقسيط' },
      { label: 'English', text: 'What is the price? I can pay cash this month.' },
      { label: 'Too short', text: 'Hi' },
    ],
    budget: 'Budget confirmed',
    phone: 'Phone marked valid (assumed)',
    phoneNote: 'The phone flag is an assumed input. This demo does not validate a real phone number.',
    route: 'Run the simulation',
    scoreLabel: 'Priority score',
    rulesHeading: 'Scoring rules',
    applied: 'applied',
    notApplied: 'not applied',
    routedTo: 'Illustrative assignment',
    followUp: (days: number) => `suggested follow-up in ${days} day${days === 1 ? '' : 's'}`,
    routingNote:
      'Round-robin across three fictional reps. No CRM record, task or notification is created.',
    noScript: 'Interactive scoring needs JavaScript. The rules and a worked example are still available below.',
    exampleHeading: 'Worked example',
  },
  proof: [
    {
      title: 'Explainable rules',
      body: 'Every score shows the exact rules that fired and the points each rule added or removed.',
    },
    {
      title: 'Deterministic routing',
      body: 'The result is assigned to a fictional rep using a local round-robin sequence.',
    },
    {
      title: 'Honest boundaries',
      body: 'The simulation does not connect to a CRM, verify phone numbers, or send messages.',
    },
  ],
  cta: {
    eyebrow: 'What would this look like in your team?',
    title: 'Map the hand-off before you automate it.',
    body: 'Start with where enquiries arrive, where they stall, and what the sales team needs next.',
    primary: 'Discuss your lead workflow',
    secondary: 'Read the prototype case study',
  },
  teaser: {
    eyebrow: 'Systems Playground / Interactive evidence',
    title: 'Try the system, not just the story.',
    body:
      'Run a fictional enquiry through the scoring rules and inspect how its priority and illustrative assignment are decided.',
    primary: 'Open the Systems Playground',
    secondary: 'Read the lead-routing case study',
    note: 'Browser-only simulation · fictional data · no live CRM or messaging',
  },
  experiments: {
    title: 'Experiments beyond GTM',
    intro: 'Exploratory work, kept separate from delivered client projects.',
    allamOs: {
      label: 'Experiment / AI workflows',
      title: 'ALLAM OS',
      body: 'Exploring structured AI-assisted workflows, verification and review.',
    },
    cine26: {
      label: 'Experiment / Cinema',
      title: 'CINE26',
      body: 'Exploring cinematic digital experiences.',
      linkLabel: 'Explore CINE26',
      href: 'https://cine26.allamashraf.dev/',
    },
  },
} as const;
