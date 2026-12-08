// All site content lives here, so updating the CV means editing one file.

export const profile = {
  name: "Robert Onuma",
  email: "ronuma1234@gmail.com",
  linkedin: "https://www.linkedin.com/in/robert-onuma-ab85a61ba",
  github: "https://github.com/ronuma1234",
  location: "Canary Wharf, London, UK",
  lookingFor: "AI engineering and AI product engineering roles",
};

export const figures = [
  { v: "£20k", t: "saved per month by replacing an external vendor with an ETL pipeline I built", c: "Foresight Group" },
  { v: "92%", t: "less time to produce sales collateral, using Flashdocs and Gemini", c: "Captify" },
  { v: "75%", t: "fewer at-risk deliverables (12 to 3), and off-track ones cut from 4 to 0", c: "Checkout.com" },
  { v: "100%", t: "tracking coverage of eligible strategic initiatives by Q3", c: "Checkout.com" },
  { v: "50%+", t: "lighter workload for the insights team with self-serve templates", c: "Captify" },
  { v: "30%+", t: "faster employee onboarding with Copilot Studio AI agents", c: "Foresight Group" },
];

export type TimelineRow = { n: string; s: string; a: [number, number]; b: [number, number]; k: "edu" | "job" | "now" };

export const timeline: TimelineRow[] = [
  { n: "BSc Computer Science", s: "Liverpool", a: [2020, 10], b: [2023, 6], k: "edu" },
  { n: "MSc Adv. Software Eng.", s: "King's College London", a: [2023, 9], b: [2024, 9], k: "edu" },
  { n: "MSc Computational Finance", s: "King's College London", a: [2024, 9], b: [2025, 9], k: "edu" },
  { n: "Captify", s: "Junior Insights Analyst", a: [2025, 1], b: [2025, 9], k: "job" },
  { n: "Foresight Group", s: "Founding Data Analyst", a: [2025, 10], b: [2026, 2], k: "job" },
  { n: "Checkout.com", s: "AI Product Engineer", a: [2026, 4], b: [2026, 12], k: "now" },
];

export const jobs = [
  {
    r: "AI Product Engineer", o: "Checkout.com (contract)", d: "Apr 2026 – present", p: "London",
    x: "Previously Portfolio Data and Automation Analyst",
    b: [
      "Built and shipped an organisation-wide approval workflow product in TypeScript, Next.js, PostgreSQL and AWS (Bedrock and an internal AI sandbox), using Claude Code and GitHub Copilot to speed up full-stack development. It turned cross-functional requirements into automated approval workflows and structured data pipelines, reached 100% tracking coverage of eligible strategic initiatives by Q3, and gave leadership a clear view of bottlenecks.",
      "Built AI-powered intake and workflow automation across two major product pillars with Python and Gemini, automating impact assessments, request classification, prioritisation and Jira-based planning. The result was one of the organisation's highest-ranked intake processes in Q2.",
      "Designed a data-driven project cost estimator that joined fragmented operational datasets, applied transformation and estimation logic, and produced structured cost outputs for product leadership's resource allocation during a company-wide planning cycle.",
      "Automated the product development lifecycle end to end with Python and Gemini, connecting delivery workflows, status tracking and risk monitoring for the launch of three strategic initiatives. Between Q2 and Q3, off-track deliverables fell from 4 to 0 and at-risk deliverables from 12 to 3.",
    ],
    t: ["TypeScript", "Next.js", "PostgreSQL", "AWS Bedrock", "Python", "Gemini", "Jira", "Claude Code", "GitHub Copilot"],
  },
  {
    r: "Founding Data Analyst", o: "Foresight Group", d: "Oct 2025 – Feb 2026", p: "London",
    b: [
      "Spotted inefficiencies in the Retail Investor Relations team's data transfers and built an ETL pipeline in Python, YAML and SQL to move data between Salesforce CRM and eFront, removing the need for an external vendor and saving £20,000 a month.",
      "Deployed AI agents for Private Equity and Investor Relations with Copilot Studio, automating startup and SME assessments and speeding up employee onboarding by over 30%.",
      "Owned a fund administration project for a unique financial product, saving £3,000 a month on an external commissions reporting system.",
      "Prevented a client-facing pipeline failure by correcting and importing over 300 investor and adviser records into the Investor Portal.",
      "Automated investor account reconciliation and added data quality checks at the source with VBA and Excel, cutting error rates in investor accounts before allotment by 23%.",
    ],
    t: ["Python", "SQL", "YAML", "Salesforce", "eFront", "Copilot Studio", "VBA", "Excel"],
  },
  {
    r: "Junior Insights Analyst", o: "Captify Technologies", d: "Jan 2025 – Sep 2025", p: "London",
    b: [
      "Led a tool that joined the Flashdocs API with the Gemini LLM API, working closely with product design and engineering, to automate sales collateral. Production time fell by 92% and sales output rose significantly.",
      "Worked with Product, Engineering, Sales and Marketing to improve operational efficiency and project delivery using AWS, Databricks, Python and SQL.",
      "Delivered insight templates for Sales and Customer Success, using SQL through PySpark for data retrieval and Python for visualisation, cutting the insights team's workload by over 50%.",
      "Built the company's first computationally efficient Geo Region analysis template in Tableau, cutting its computation cost by nearly 100%.",
    ],
    t: ["Gemini API", "Flashdocs API", "AWS", "Databricks", "PySpark", "SQL", "Python", "Tableau"],
  },
] as { r: string; o: string; d: string; p: string; x?: string; b: string[]; t: string[] }[];

export const skills = [
  { h: "AI and automation", i: ["Artificial intelligence", "Agentic automation", "AI orchestration", "AI software development lifecycle", "Claude Code", "Machine learning"] },
  { h: "Software engineering", i: ["Python", "TypeScript", "Next.js", "SQL", "Domain-driven design", "Test-driven development", "Software measurement and testing"] },
  { h: "Data and analysis", i: ["Big data", "Statistics", "Microsoft Excel", "Google Sheets"] },
  { h: "Communication", i: ["Presentation", "Microsoft PowerPoint", "Google Slides", "Communication", "Teamwork"] },
  { h: "How I work", i: ["Strategic and tactical thinking", "Problem solving", "Critical thinking", "Detail-oriented", "Quick learner", "Adaptable", "Innovation"] },
];

export const education = [
  { h: "MSc Computational Finance", s: "King's College London", d: "Sep 2024 – Sep 2025", r: "Merit" },
  { h: "MSc Advanced Software Engineering", s: "King's College London", d: "Sep 2023 – Sep 2024", r: "Merit" },
  { h: "BSc Computer Science", s: "University of Liverpool", d: "Oct 2020 – Jun 2023", r: "First class" },
];

export const quotes = [
  {
    q: "Robert was a very strong member of our team, he always gave it his all, with great attitude to learn and adapt even though we threw many different challenges at him. He's a great person to work with and will achieve great things in his career.",
    who: "Thomas Dobereiner",
    role: "Head of Strategy & Operations at Checkout.com; previously Product Manager at Revolut and Wise. December 2026.",
  },
  {
    q: "Robert is an outstanding mentee, being able to showcase great analytical, communication, and presentation skills. From carefully transforming complex datasets into insightful stories, to proactively applying every constructive feedback into his project, Robert showed determination towards becoming a top-tier data analyst in business settings. He is delightful to work with, and I have no doubt that he will continue to excel in applying data-driven solutions in business challenges. Anyone looking for a skilled and strategic-minded data professional would love having him on their team.",
    who: "Anushan Kirupakaran",
    role: "Data Analyst at Apple; previously Data Analyst at TikTok. February 2025.",
  },
];
