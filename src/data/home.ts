// Home page content that repeats a pattern: services and process stages.

export const services = [
  {
    icon: 'message-square-text',
    title: 'AI & LLM solutions',
    build: 'Assistants and natural-language interfaces over your own data, such as asking a database a question in plain English.',
    problem: 'AI answers are easy to produce and hard to trust. Without measurement, nobody knows when the system is wrong.',
    deliverables: 'A working prototype, guardrails on what it can do, and an evaluation against a baseline with its limits written down.',
    evidence: [
      { label: 'Q-P Plot Digitiser (text to SQL)', href: 'https://github.com/sa-diq/rock-strength' },
      { label: 'FPL assistant (in progress)', href: 'https://github.com/sa-diq/fpl-assistant' },
    ],
  },
  {
    icon: 'chart-line',
    title: 'Machine learning & predictive analytics',
    build: 'Forecasting, classification and risk-scoring models, from feature pipeline to served prediction.',
    problem: "Planning on last week's numbers or gut feel, when the data to anticipate demand or risk already exists.",
    deliverables: 'A trained model with a baseline comparison, tracked experiments, and an API or batch job your systems can call.',
    evidence: [
      { label: 'EV charging demand forecasting', href: '/work/ev-demand-forecasting/' },
      { label: 'Customer segmentation', href: 'https://github.com/sa-diq/customer-segmentation' },
    ],
  },
  {
    icon: 'chart-scatter',
    title: 'Data science & analytics',
    build: 'Statistical analysis, segmentation and interactive dashboards that answer a specific question.',
    problem: 'Data is collected but not used, or reports describe what happened without saying what to do next.',
    deliverables: 'An analysis with its method and caveats, and a dashboard in Streamlit or Power BI that people can use without me.',
    evidence: [
      { label: 'Sponsor Licence dashboard', href: 'https://github.com/sa-diq/uktier2-sponsorlist' },
      { label: 'Customer segmentation', href: 'https://github.com/sa-diq/customer-segmentation' },
    ],
  },
  {
    icon: 'workflow',
    title: 'AI automation & data workflows',
    build: 'Scheduled pipelines that collect, check and publish data, and flag what changed, without anyone running them by hand.',
    problem: 'Repetitive manual data work, and pipelines that fail silently and feed wrong numbers downstream.',
    deliverables: 'An automated pipeline with validation checks on every run, a change log, and documentation for handover.',
    evidence: [
      { label: 'Sponsor Licence Tracker pipeline', href: 'https://github.com/sa-diq/uktier2-sponsorlist' },
      { label: 'FPL data collector', href: 'https://github.com/sa-diq/fpl-assistant' },
    ],
  },
];

export const process = [
  { icon: 'search', title: 'Discovery', text: 'Agree the decision the work should support, who will use the output, and what would count as success.', output: 'problem statement and success criterion' },
  { icon: 'pencil-ruler', title: 'Solution design', text: 'Choose the simplest approach that could meet the criterion, and the baseline it has to beat.', output: 'approach, data plan and baseline' },
  { icon: 'code-xml', title: 'Development', text: 'Build in versioned, tested code, with pipelines that can be re-run from scratch.', output: 'a working system' },
  { icon: 'clipboard-check', title: 'Evaluation', text: 'Test on held-out data against the baseline, and write down where the system fails.', output: 'evaluation report with limitations' },
  { icon: 'package-check', title: 'Delivery', text: 'Ship it as an API, dashboard or scheduled job, with documentation so your team can run it.', output: 'deployed system and handover notes' },
];
