// All content is taken from Frederick's resume. Edit here to update the site.

export const profile = {
  name: 'Frederick Kah Keong Ho',
  short: 'Frederick',
  last: 'Ho',
  role: 'Senior Data Scientist',
  location: 'Singapore',
  email: 'toby7153030@gmail.com',
  linkedin: 'https://sg.linkedin.com/in/frederick-kah-keong-ho-42a80188',
  linkedinLabel: 'in/frederick-kah-keong-ho',
  resume: '/resume/Frederick-Ho-Resume.pdf',
  tagline:
    'I use machine learning, experiments and product analytics to find the users that matter, measure what really moved, and turn data into growth decisions — at Google and Grab.',
  summary:
    'Data Scientist with 7+ years of experience across leading technology companies, including Google and Grab, specialising in machine learning, product analytics, quantitative strategy and data-driven growth. I apply ML to user segmentation and targeting, design and evaluate experiments, analyse customer behaviour and measure incremental business impact — working side by side with product, engineering and marketing teams.',
};

export const chapters = [
  { id: 'hero', label: 'Intro' },
  { id: 'stack', label: 'Stack' },
  { id: 'journey', label: 'Experience' },
  { id: 'work', label: 'Highlights' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '2013', label: 'Working with data since' },
  { value: '8', label: 'Roles across Google, Grab & Public Bank' },
  { value: '3', label: 'Grab delivery verticals led — Food, Mart, Express' },
  { value: 'MS CS', label: 'Georgia Institute of Technology' },
];

export const stack = [
  {
    title: 'Programming & Data Analysis',
    color: '#c4b5fd',
    items: ['Python', 'SQL', 'Quantitative Analysis', 'Statistical Analysis', 'Clickstream Data', 'Visualisation', 'Tableau'],
  },
  {
    title: 'Machine Learning',
    color: '#67e8f9',
    items: ['User Segmentation', 'Targeting', 'Predictive Analytics', 'Recommendation Systems', 'Content Prioritisation', 'ML Platform Integration'],
  },
  {
    title: 'Experimentation',
    color: '#f9a8d4',
    items: ['Experimental Design', 'A/B Testing', 'Incrementality', 'Campaign Performance', 'Marketing Effectiveness'],
  },
  {
    title: 'Product & Growth',
    color: '#a5b4fc',
    items: ['Product Analytics', 'User Engagement', 'Customer Behaviour', 'Growth Analytics', 'Product Strategy', 'Mentorship'],
  },
];

export const jobs = [
  {
    company: 'Google',
    role: 'Data Scientist',
    dates: '02/2023 – Present',
    place: 'Singapore',
    ink: '#67e8f9',
    points: [
      'Partner with marketing teams across consumer apps, Android, G1 and GPay.',
      'Use machine learning to identify key user segments and propose targeting based on the findings.',
      'Design experiments for Google’s owned & operated marketing channels, including experiments running across owned and paid channels together.',
      'Measure the incremental impact of owned-channel campaigns — and the incremental lift owned brings on top of paid.',
    ],
  },
  {
    company: 'Google',
    role: 'Quantitative Strategist, Growth Lab',
    dates: '12/2021 – 02/2023',
    place: 'Singapore',
    ink: '#a5b4fc',
    points: [
      'Worked with marketing partners across consumer apps, privacy & safety, and devices & services.',
      'Designed experiments for Google’s owned & operated marketing channels.',
      'Measured the incremental impact of owned & operated campaigns.',
    ],
  },
  {
    company: 'Grab',
    role: 'Principal Data Scientist (Analytics)',
    dates: '06/2021 – 11/2021',
    place: 'Singapore',
    ink: '#86efac',
    points: [
      'Owned product management and engagement metrics for Grab’s Homepage Feed.',
      'Created the content-prioritisation policy for the Feed ahead of its ML-platform integration, then worked with engineering on the integration and its experiments.',
      'Brought Food, Offers, Financials and Ads content onto the Feed with partner product teams.',
      'Guided data scientists and analysts on clickstream data, and ran experiment design and readouts for all Feed content experiments.',
    ],
  },
  {
    company: 'Grab',
    role: 'Senior Product Analytics Manager',
    dates: '09/2019 – 05/2021',
    place: 'Singapore',
    ink: '#c4b5fd',
    points: [
      'Managed the Deliveries Analytics team covering Food, Mart and Express.',
      'Mentored managers and aspiring leaders; set the strategic direction of the team’s analytics data models.',
      'Built a heuristics-based product impact sizing model for the Deliveries business.',
      'Helped build a model recommending inventory for the Dark Store business in Indonesia.',
    ],
  },
  {
    company: 'Grab',
    role: 'Product Analytics Manager I',
    dates: '04/2018 – 09/2019',
    place: 'Singapore',
    ink: '#f9a8d4',
    points: [
      'Introduced automation and processes to raise team efficiency.',
      'Created the first iteration of Food Discovery Analytics, used by PMs and Operations to optimise eater conversion funnels.',
      'Built and ran data pipelines for Food Search performance — top keywords, conversion rates.',
      'Consulted on Project Pixel, Upsell at Carousell and the Allocation Cooldown Experiment.',
    ],
  },
  {
    company: 'Grab',
    role: 'Data Scientist (Analytics)',
    dates: '10/2016 – 04/2018',
    place: 'Singapore',
    ink: '#fcd34d',
    points: [
      'Designed and ran A/B tests via Leanplum and communicated results to stakeholders.',
      'Built the dashboard for the newly launched Rewards programme and measured its effect via A/B test.',
      'Specified in-app events in Leanplum for better visibility into passenger behaviour.',
      'Co-designed the Campaign Tracker dashboard and built the Partnership API bookings & revenue dashboard.',
    ],
  },
  {
    company: 'Grab',
    role: 'Regional Business Intelligence Analyst',
    dates: '06/2014 – 09/2016',
    place: 'Singapore',
    ink: '#7dd3fc',
    points: [
      'Led the design and rollout of Tableau dashboards so business users could make data-driven decisions.',
      'Ran regional studies and turned them into growth recommendations.',
      'Investigated possible fraudulent bookings and designed internal checks.',
      'Prepared accurate data for monthly investor reporting.',
    ],
  },
  {
    company: 'Public Bank Berhad',
    role: 'Graduate Trainee, Risk Management',
    dates: '05/2013 – 05/2014',
    place: 'Kuala Lumpur, Malaysia',
    ink: '#fda4af',
    points: [
      'Prepared repricing gap and EVE reports for Basel Pillar III disclosure, plus market-risk capital adequacy reports.',
      'Analysed movements in risk-weighted asset values.',
      'Improved Excel reporting templates with time-saving formulas and macros.',
    ],
  },
];

export const highlights = [
  {
    no: '01',
    org: 'Google',
    title: 'Owned + paid incrementality',
    body: 'Experiments that run across Google’s owned channels and paid media at once, measuring how much extra lift owned marketing adds on top of paid.',
    tags: ['Experimental design', 'Incrementality', 'Marketing'],
  },
  {
    no: '02',
    org: 'Google',
    title: 'ML user segmentation',
    body: 'Machine learning to find the user segments that matter for products such as GPay, Android and G1, and targeting proposals built from them.',
    tags: ['Machine learning', 'Segmentation', 'Targeting'],
  },
  {
    no: '03',
    org: 'Grab',
    title: 'Homepage Feed',
    body: 'Owned engagement metrics for Grab’s Homepage Feed, wrote its content-prioritisation policy, and ran experiments through its ML-platform integration.',
    tags: ['Ranking', 'Experimentation', 'Product'],
  },
  {
    no: '04',
    org: 'Grab',
    title: 'Dark Store inventory model',
    body: 'Part of the team that built a model recommending which items to stock for the Dark Store business in Indonesia.',
    tags: ['Recommendation', 'Retail', 'Modelling'],
  },
  {
    no: '05',
    org: 'Grab',
    title: 'Food Discovery Analytics',
    body: 'The first version of Food Discovery Analytics plus Food Search pipelines, used by PMs and Operations to tune eater conversion funnels.',
    tags: ['Funnels', 'Pipelines', 'Search'],
  },
  {
    no: '06',
    org: 'Grab',
    title: 'Rewards programme A/B',
    body: 'The launch dashboard for Grab Rewards and an A/B test measuring what the programme actually changed.',
    tags: ['A/B testing', 'Loyalty', 'Dashboards'],
  },
];

export const process = [
  { step: 'Frame', text: 'Agree the business question and the decision it should change, with product, marketing and engineering in the room.' },
  { step: 'Instrument', text: 'Get the events and clickstream right first, so the numbers can be trusted later.' },
  { step: 'Model', text: 'Segment, predict or rank with ML where it helps — and use simple heuristics where they are enough.' },
  { step: 'Experiment', text: 'Design the test, size it, and measure true incremental impact rather than correlation.' },
  { step: 'Decide', text: 'Turn results into clear recommendations leadership can act on, then mentor the team to repeat it.' },
];

export const education = [
  { school: 'Georgia Institute of Technology', degree: 'Master of Science, Computer Science', years: '2021 – 2024' },
  { school: 'Heriot-Watt University', degree: 'BSc, Actuarial Science', years: '2009 – 2012' },
];
