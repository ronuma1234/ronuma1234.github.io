// All site content lives here, so updating the story means editing one file.

export const profile = {
  name: "Robert Onuma",
  email: "ronuma1234@gmail.com",
  linkedin: "https://www.linkedin.com/in/robert-onuma-ab85a61ba",
  github: "https://github.com/ronuma1234",
  location: "London, UK",
  available: "January 2027",
};

// Hero proof strip. `to` is the number the counter animates to; `text` is shown as-is (no count-up).
export type Proof = { to?: number; pre?: string; suf?: string; text?: string; label: string; from: string };
export const proof: Proof[] = [
  { to: 20, pre: "£", suf: "k", label: "saved every month by replacing an outside vendor", from: "Foresight Group" },
  { to: 92, suf: "%", label: "faster sales decks: a full work day down to minutes", from: "Captify" },
  { text: "4→0", label: "off-track deliverables across three strategic launches", from: "Checkout.com" },
  { text: "Bigger remit", label: "hired as an analyst; my first months of work led to a larger role building the product", from: "Checkout.com" },
];

export type Chapter = {
  id: string;
  n: string;
  where: string;
  role: string;
  when: string;
  title: string;
  lead: string;
  scope: string;
  scale: number; // 0–100, how big the problem got
  stats: { v: string; t: string }[];
  points: string[]; // first 3 always shown, the rest behind "Show more"
  tags: string[];
  links?: { label: string; href: string }[];
  approvalFlow?: boolean;
};

export const chapters: Chapter[] = [
  {
    id: "foundations",
    n: "01",
    where: "Liverpool and King's College London",
    role: "BSc Computer Science · two MScs",
    when: "2020 – 2025",
    title: "Learn the machine. Then learn the money.",
    lead:
      "A first-class BSc in Computer Science, then two deliberate MScs at King's: Advanced Software Engineering, then Computational Finance. The aim was an engineer who speaks finance.",
    scope: "A 50-person trial",
    scale: 22,
    stats: [
      { v: "First", t: "BSc Computer Science, University of Liverpool (2020–23)" },
      { v: "96%", t: "of trial participants backed launching SustainabilityCoin" },
      { v: "88%", t: "said they'd be more likely to act sustainably with it" },
    ],
    points: [
      "MSc Advanced Software Engineering, King's College London (Merit, 2023–24), followed by MSc Computational Finance, King's College London (Merit, 2024–25).",
      "Built SustainabilityCoin, an ERC20 token in Solidity that rewards activity tied to the UN Sustainable Development Goals, with a Python and React app on top.",
      "Didn't stop at building it: tested the prototype in a randomised controlled trial with 50 people.",
    ],
    tags: ["Solidity", "Python", "React", "TypeScript", "Software engineering", "Quant finance"],
    links: [
      { label: "SustainabilityCoin on GitHub", href: "https://github.com/ronuma1234/SustainabilityCoin" },
      { label: "Watch the demo", href: "https://youtu.be/yi7GJrkSM_I" },
    ],
  },
  {
    id: "captify",
    n: "02",
    where: "Captify",
    role: "Junior Insights Analyst",
    when: "Jan – Sep 2025",
    title: "Nobody asked.",
    lead:
      "Sales decks took about a full work day each. Nobody asked me to fix it. I built a tool on the Flashdocs API and Gemini that brought it down to a few minutes, while finishing my second MSc.",
    scope: "Sales and insights teams",
    scale: 45,
    stats: [
      { v: "92%", t: "faster sales collateral: a work day down to minutes" },
      { v: "50%+", t: "lighter workload for the insights team" },
      { v: "~100%", t: "compute cost cut on Geo Region analysis" },
    ],
    points: [
      "Built the Flashdocs + Gemini collateral tool with product design and engineering. Sales output rose significantly.",
      "Built the company's first computationally efficient Geo Region analysis template in Tableau, cutting its compute cost by nearly 100%.",
      "Delivered self-serve insight templates for Sales and Customer Success (PySpark SQL, Python), cutting the insights team's workload by over 50%.",
      "Worked across Product, Engineering, Sales and Marketing on delivery and efficiency using AWS, Databricks, Python and SQL.",
    ],
    tags: ["Gemini API", "Flashdocs API", "AWS", "Databricks", "PySpark", "SQL", "Tableau"],
  },
  {
    id: "foresight",
    n: "03",
    where: "Foresight Group",
    role: "Founding Data Analyst",
    when: "Oct 2025 – Feb 2026",
    title: "The £20k-a-month leak.",
    lead:
      "Investor data between Salesforce and eFront ran through an outside vendor at £20,000 a month. I spotted it, pitched the replacement, and built the ETL pipeline that made the vendor unnecessary.",
    scope: "Investor relations and fund administration",
    scale: 68,
    stats: [
      { v: "£20k", t: "saved per month: in-house ETL replaced the vendor" },
      { v: "£3k", t: "saved per month on commissions reporting" },
      { v: "30%+", t: "faster onboarding with Copilot Studio AI agents" },
    ],
    points: [
      "Built the Salesforce CRM ↔ eFront ETL pipeline in Python, YAML and SQL.",
      "Prevented a client-facing pipeline failure by correcting and importing 300+ investor and adviser records into the Investor Portal.",
      "Added source-level data quality checks and automated reconciliation, cutting investor-account errors before allotment by 23%.",
      "Deployed Copilot Studio AI agents for Private Equity and Investor Relations, automating startup and SME assessments and speeding up onboarding by over 30%.",
      "Owned a fund administration project for a unique financial product, saving £3,000 a month on an external commissions reporting system.",
    ],
    tags: ["Python", "SQL", "YAML", "Salesforce", "eFront", "Copilot Studio", "VBA"],
  },
  {
    id: "checkout",
    n: "04",
    where: "Checkout.com",
    role: "AI Product Engineer (contract)",
    when: "Apr 2026 – present",
    title: "Hired as an analyst. Trusted with the product.",
    lead:
      "I joined as Portfolio Data & Automation Analyst and learned the Atlassian ecosystem and its APIs before day one, so I delivered from the first week. That work led to a larger role building the product itself.",
    scope: "Organisation-wide, up to the C-suite",
    scale: 100,
    stats: [
      { v: "100%", t: "tracking coverage of eligible strategic initiatives by Q3" },
      { v: "4→0", t: "off-track deliverables; at-risk 12→3, across three launches" },
      { v: "Top", t: "ranked among the highest intake processes by leadership in Q2" },
    ],
    points: [
      "Built an organisation-wide approval workflow product in TypeScript, Next.js, PostgreSQL and AWS Bedrock, used by senior leaders and the C-suite.",
      "Built AI intake automation in Python and Gemini (impact assessment, classification, prioritisation, Jira planning), ranked among the highest intake processes by leadership in Q2.",
      "Built PDLC automation tooling that gave the team the visibility to take off-track deliverables from 4 to 0 and at-risk from 12 to 3 across three strategic launches.",
      "Designed a project cost-estimation solution that joined fragmented operational data into structured cost outputs for leadership's planning cycle.",
    ],
    tags: ["TypeScript", "Next.js", "PostgreSQL", "AWS Bedrock", "Python", "Gemini", "Jira", "Claude Code", "GitHub Copilot"],
    approvalFlow: true,
  },
];

// Where I make impact: three areas, each backed by work described in the chapters.
export const impact = [
  {
    h: "Product",
    k: "Find the right problem.",
    i: [
      "Spotted problems nobody asked me to fix and pitched the fix: day-long sales decks at Captify, a £20k-a-month vendor at Foresight.",
      "Built an AI intake process (impact assessment, classification, prioritisation) ranked among the highest by leadership.",
      "Worked with product design and engineering on a collateral tool that cut a work day to minutes.",
    ],
  },
  {
    h: "Delivery",
    k: "Get it over the line.",
    i: [
      "Built PDLC tooling that helped take off-track deliverables from 4 to 0, and at-risk from 12 to 3, across three strategic launches.",
      "Reached 100% tracking coverage of eligible strategic initiatives by Q3, used by senior leaders and the C-suite.",
      "Designed cost estimation that turned fragmented operational data into structured outputs for leadership planning.",
    ],
  },
  {
    h: "Engineering",
    k: "Build it properly.",
    i: [
      "Shipped an organisation-wide approval product in TypeScript, Next.js, PostgreSQL and AWS Bedrock.",
      "Built the Salesforce ↔ eFront ETL pipeline in Python, YAML and SQL that replaced the vendor.",
      "Reviewed AI agents' plans against domain-driven design and corrected them before they shipped.",
    ],
  },
];

// How I work: soft skills, each with its evidence.
export const howIWork = [
  { h: "Ownership", t: "I spot the problem, pitch the fix and build it, without waiting to be asked." },
  { h: "Stakeholders", t: "My approval product is used by senior leaders and the C-suite at Checkout.com." },
  { h: "Communication", t: "“Carefully transforming complex datasets into insightful stories.”", by: "Anushan, mentor" },
  { h: "Adaptability", t: "“Great attitude to learn and adapt even though we threw many different challenges at him.”", by: "Thomas, Checkout.com" },
  { h: "Collaboration", t: "Worked across Product, Engineering, Sales and Marketing to deliver." },
];

export const aiCatches = [
  {
    file: "plan: new planning feature",
    ai: "domains/planning-org/",
    me: "domains/org-structure/",
    why: "The domain already exists. A second name for it splits the ubiquitous language.",
  },
  {
    file: "plan: approval requests",
    ai: "pointOfContact.requestApproval()",
    me: "approval.request()",
    why: "Approvals have a designated domain. Business logic belongs where the business would look for it.",
  },
];

export const skills = [
  { h: "AI & automation", i: ["Agentic automation", "AI orchestration", "LLM APIs (Gemini, Bedrock)", "Copilot Studio", "Claude Code", "GitHub Copilot", "Machine learning"] },
  { h: "Engineering", i: ["TypeScript", "Next.js", "Python", "SQL", "PostgreSQL", "Domain-driven design", "Test-driven development"] },
  { h: "Data & finance", i: ["ETL pipelines", "PySpark", "Databricks", "Tableau", "Statistics", "Computational finance"] },
  { h: "Platforms", i: ["AWS", "Jira & Atlassian APIs", "Salesforce", "eFront", "Excel & VBA"] },
];

export const quotes = {
  main: {
    head: "A very strong member of our team.",
    em: "a very strong member of our team",
    org: "Checkout.com",
    q: "Robert was a very strong member of our team, he always gave it his all, with great attitude to learn and adapt even though we threw many different challenges at him. He's a great person to work with and will achieve great things in his career.",
    who: "Thomas Dobereiner",
    role: "Head of Strategy & Operations, Checkout.com",
    prev: "Previously Product Manager at Revolut and Wise",
  },
  second: {
    head: "He is delightful to work with.",
    org: "Mentor",
    q: "Robert is an outstanding mentee, being able to showcase great analytical, communication, and presentation skills. From carefully transforming complex datasets into insightful stories, to proactively applying every constructive feedback into his project, Robert showed determination towards becoming a top-tier data analyst in business settings. He is delightful to work with, and I have no doubt that he will continue to excel in applying data-driven solutions in business challenges. Anyone looking for a skilled and strategic-minded data professional would love having him on their team.",
    who: "Anushan Kirupakaran",
    role: "Data Analyst, Apple",
    prev: "Previously Data Analyst at TikTok",
  },
  third: {
    head: "Absolutely fantastic to work with.",
    org: "Checkout.com",
    q: "Robert was absolutely fantastic to work with – blending deep subject matter expertise with a can do attitude and a warm presence. Really enjoyed working alongside him and am sure he'll go on to do great things.",
    who: "Abi Dimmock",
    role: "Strategy & Operations, Checkout.com",
    prev: "CEO Office",
  },
};
