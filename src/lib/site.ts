/**
 * Everything a non-developer might want to change lives here:
 * the studio name, contact details, headline numbers and case-study copy.
 */

export const SITE = {
  name: "AutoGroww",
  url: "https://autogroww.in",
  tagline: "AI automation & software studio",
  // Used for the browser tab and search results (keep under ~60 characters).
  seoTitle: "AutoGroww — AI Automation & Software Development Agency",
  // Used as the search-result snippet (keep under ~160 characters).
  description:
    "AutoGroww is an AI automation and software development agency. We build workflow automations, AI agents, web platforms and internal tools that run in production.",
  // One-paragraph plain-language summary, used for AI assistants and structured data.
  summary:
    "AutoGroww is an AI automation and software development agency. It designs, builds and runs workflow automations, AI agents with human approval, web platforms, client portals and internal tools. Its work is live in production across more than five platforms serving over 2,000 users, in sectors including venture capital and legal dispute resolution.",
  keywords: [
    "AI automation agency",
    "workflow automation",
    "AI agents",
    "business process automation",
    "custom software development",
    "web application development",
    "internal tools",
    "client portal development",
    "automation consulting",
  ],
  contactEmail: "abhinavsrivas05@gmail.com",
  location: "Remote · working with teams worldwide",
  replyTime: "one business day",
};

export const STATS = [
  { value: 5, suffix: "+", label: "Live platforms" },
  { value: 2000, suffix: "+", label: "Users served" },
  { value: 24, suffix: "/7", label: "Workflows running" },
  { value: 100, suffix: "%", label: "Server-side auth" },
];

export const FEATURES = [
  {
    title: "In production, not in a deck",
    body: "Everything here is live, with real users depending on it every day.",
  },
  {
    title: "Built to fail safely",
    body: "Our workflows check first, never guess and never send twice.",
  },
  {
    title: "On the data you already have",
    body: "We build on your existing database and tools. No migration first.",
  },
];

// Each solution: a department tag, a name, a description, and its three steps (what starts it, what happens, what comes out).
export const SOLUTIONS = [
  {
    tag: "Sales",
    title: "Lead qualification agent",
    body: "An AI agent reads each enquiry, enriches the company, scores the fit, updates the CRM and drafts a reply for approval.",
    flow: ["Form submitted", "AI scores fit", "Reply drafted"],
  },
  {
    tag: "Communication",
    title: "Guarded email broadcasts",
    body: "Personalised bulk email from your own admin panel, with test sends, typed confirmation, pacing and per-recipient status.",
    flow: ["Send pressed", "Count confirmed", "Emails delivered"],
  },
  {
    tag: "Reporting",
    title: "Scheduled reports",
    body: "Weekly and monthly reports assembled from live data and delivered to the people who need them, without anyone compiling them.",
    flow: ["Monday 9:00", "Data gathered", "Report sent"],
  },
  {
    tag: "Operations",
    title: "Client onboarding",
    body: "Accounts provisioned, credentials issued and welcome emails sent the moment a new client is added, with a forced first-login reset.",
    flow: ["Client added", "Account created", "Welcome sent"],
  },
  {
    tag: "Internal",
    title: "Announcements and alerts",
    body: "Product updates and maintenance notices shown once to the right audience, with a record of who has seen them.",
    flow: ["Notice published", "Audience matched", "Shown once"],
  },
];

export const FAQS = [
  {
    q: "What kind of work can you automate?",
    a: "Anything that follows rules and repeats: lead handling, syncing data between spreadsheets and databases, reports, reminders, outreach and document processing. Where a person needs to use judgement, we keep them in the loop with an approval step.",
  },
  {
    q: "Do we have to replace the tools we already use?",
    a: "No. We build on your existing database, spreadsheets and apps. One of our live platforms sits on top of a database and workflows that were already running before we arrived.",
  },
  {
    q: "How long until something is live?",
    a: "A first workflow is usually running within two to three weeks. Full platforms take longer, but you see working software on a staging link from the first weeks, not at the end.",
  },
  {
    q: "What happens when an automation fails?",
    a: "It fails safely. Our workflows validate inputs before acting, abort if a source comes back empty, never retry in a way that could send something twice, and report anything ambiguous to a person.",
  },
  {
    q: "Is our data secure?",
    a: "Access is checked on the server for every request, users only see what their role allows, secrets stay out of the code, and sensitive records keep an audit trail.",
  },
  {
    q: "How do we get started?",
    a: "Send us a note through the contact page. We reply within one business day, hold a 30-minute call, and follow up with a short plan: scope, a fixed first milestone and a price.",
  },
];

/**
 * Delivered work, described by what was built rather than who it was built for.
 * Client names and links are deliberately left out.
 */
export type Project = {
  id: "portal" | "cases" | "calls";
  /** The badge on the card. */
  status: "Live" | "New";
  sector: string;
  title: string;
  summary: string;
  software: string[];
  automations: string[];
  /** Headings for the two lists, when "Software built" and "Automations delivered" do not fit. */
  listTitles?: [string, string];
};

export const PROJECTS: Project[] = [
  {
    id: "portal",
    status: "Live",
    sector: "Venture capital",
    title: "Deal-flow platform with a founder portal",
    summary:
      "A signed-in portal for founders and an operations panel for the investment team, built on the firm's existing database, with automated workflows doing the background work.",
    software: [
      "Founder portal: dashboard, matches, meetings, financials",
      "Admin and operations panel with search, filters and reports",
      "Role-based sign-in, with a forced password reset on first login",
      "Public marketing site with an animated, interactive hero",
    ],
    automations: [
      "Hourly sync from the team's spreadsheet into the database",
      "Guarded email broadcasts with per-recipient delivery status",
      "Account provisioning and credentials for new founders",
      "In-app announcements shown once to the right audience",
    ],
  },
  {
    id: "cases",
    status: "Live",
    sector: "Legal · dispute resolution",
    title: "Online arbitration platform",
    summary:
      "A public website and three signed-in workspaces for registry staff, the parties and arbitrators, all reading and writing one case record from filing to final award.",
    software: [
      "Registry workspace for administering cases",
      "Parties workspace for filing and responding",
      "Arbitrator workspace for hearings and awards",
      "Public website, plus documents with full version history",
    ],
    automations: [
      "Email verification and one-time sign-in codes",
      "An audit trail written automatically for every action",
      "Permissions enforced on the server for every request",
      "Database changes applied automatically on each release",
    ],
  },
  {
    id: "calls",
    status: "Live",
    sector: "Voice AI · any business",
    title: "AI phone agent that makes and takes calls",
    summary:
      "A voice agent that answers a business's incoming calls and makes its outgoing ones, holding a natural, spoken conversation instead of reading out a menu.",
    listTitles: ["What it does", "Where it helps"],
    software: [
      "Answers incoming calls",
      "Makes outgoing calls",
      "Speaks and listens in natural conversation",
      "Adapts to the business it is calling for",
    ],
    automations: [
      "Picking up when the team is busy",
      "Following up on new enquiries",
      "Reminders and confirmations",
      "Answering common questions",
    ],
  },
];

/** The AI calling section: two products, and the choices in its proposal form. */
export const CALLING = {
  intro:
    "An agent that handles the conversations, and a manager that keeps track of them. Take either one, or both together.",
  products: [
    {
      title: "AI Calling Agent",
      body: "Answers and makes phone calls for your business, in natural spoken conversation.",
      points: [
        "Answers incoming calls, day or night",
        "Makes outgoing calls for reminders and follow-ups",
        "Passes the call to a person when needed",
        "Can speak more than one language",
      ],
    },
    {
      title: "AI Call Manager",
      body: "Keeps your calls organised, so your team knows what happened and what to do next.",
      points: [
        "Every call listed in one place",
        "A recording and written transcript of each call",
        "A short summary, so nobody has to listen back",
        "Key details picked out, such as a callback time",
      ],
    },
  ],
  choices: ["Calling agent", "Call manager", "Both"],
  budgets: ["$200–500", "$500–1k", "$1k–5k", "$5k+", "not sure yet"],
} as const;

export const SERVICES = [
  {
    id: "01",
    title: "AI automation",
    body: "Workflows and AI agents that take the repetitive work off your team: lead handling, syncing, reporting, outreach, document processing.",
    points: ["Workflow design and build", "AI agents with human approval", "Monitoring and safe retries"],
  },
  {
    id: "02",
    title: "Product engineering",
    body: "Portals, dashboards and platforms built for real users. Role-based access, audit trails and tests come as standard, not as a phase two.",
    points: ["Fast, responsive front ends", "Secure, tested back ends", "Auth, roles and permissions"],
  },
  {
    id: "03",
    title: "Internal tools",
    body: "The admin panel your operations team actually wants, built on the data you already have rather than a migration you don't need.",
    points: ["Works with your existing database", "Search, filters, reports", "Bulk actions with guard rails"],
  },
  {
    id: "04",
    title: "Launch and run",
    body: "We deploy it, watch it and keep improving it. You get a system that stays up and a team that answers when something changes.",
    points: ["Cloud deployment", "Staging and test accounts", "Ongoing iteration"],
  },
];

export const PROCESS = [
  {
    step: "Map",
    time: "Week 1",
    body: "We sit with the people doing the work and trace what actually happens, including the spreadsheet nobody mentions. You get a short plan with a fixed first milestone.",
  },
  {
    step: "Prototype",
    time: "Weeks 2–3",
    body: "A working slice on your real data, not a slide deck. You click through it and tell us what's wrong while it's still cheap to change.",
  },
  {
    step: "Build",
    time: "Weeks 4+",
    body: "We ship in small pieces to a staging environment you can open any time. Permissions, tests and audit trails go in from the start.",
  },
  {
    step: "Run",
    time: "Ongoing",
    body: "We launch it, monitor it and keep going. Workflows get watched, failures get reported, and new ideas go into the next cycle.",
  },
];

export const NEEDS = ["an AI automation", "a web platform", "an internal tool", "something else"];
export const BUDGETS = ["under $5k", "$5k–15k", "$15k–40k", "$40k+", "not sure yet"];
export const TIMELINES = ["right away", "within a month", "this quarter", "just exploring"];
