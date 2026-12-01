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
  contactEmail: "abhinav@autogroww.in",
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
    body: "Everything on this page is live. Our platforms serve more than 2,000 real users, with real permissions, audit trails and people depending on them every day.",
  },
  {
    title: "Built to fail safely",
    body: "Automations break when a sheet is empty or a request times out. Ours validate first, never guess, never send twice, and tell a person when something needs a decision.",
  },
  {
    title: "On the data you already have",
    body: "We build on your existing database, spreadsheets and tools rather than asking you to migrate. You get value in weeks, not after a re-platforming project.",
  },
];

export const SOLUTIONS = [
  {
    tag: "Sales",
    title: "Lead qualification agent",
    body: "An AI agent reads each enquiry, enriches the company, scores the fit, updates the CRM and drafts a reply for approval.",
  },
  {
    tag: "Operations",
    title: "Sheet-to-database sync",
    body: "Keeps the spreadsheet your team works in and the product database in step, with careful matching and no guessing.",
  },
  {
    tag: "Communication",
    title: "Guarded email broadcasts",
    body: "Personalised bulk email from your own admin panel, with test sends, typed confirmation, pacing and per-recipient status.",
  },
  {
    tag: "Reporting",
    title: "Scheduled reports",
    body: "Weekly and monthly reports assembled from live data and delivered to the people who need them, without anyone compiling them.",
  },
  {
    tag: "Operations",
    title: "Client onboarding",
    body: "Accounts provisioned, credentials issued and welcome emails sent the moment a new client is added, with a forced first-login reset.",
  },
  {
    tag: "Internal",
    title: "Announcements and alerts",
    body: "Product updates and maintenance notices shown once to the right audience, with a record of who has seen them.",
  },
];

export const CAPABILITY_GROUPS = ["All", "Product", "Automation", "Data & access", "Quality"] as const;

export const CAPABILITIES: { name: string; group: (typeof CAPABILITY_GROUPS)[number] }[] = [
  { name: "Web apps and portals", group: "Product" },
  { name: "Admin and operations panels", group: "Product" },
  { name: "Dashboards and reporting", group: "Product" },
  { name: "Marketing sites with motion", group: "Product" },
  { name: "Workflow automation", group: "Automation" },
  { name: "AI agents with human approval", group: "Automation" },
  { name: "Scheduled jobs and syncs", group: "Automation" },
  { name: "Email and notifications", group: "Automation" },
  { name: "Builds on your existing data", group: "Data & access" },
  { name: "Role-based access", group: "Data & access" },
  { name: "Audit trails", group: "Data & access" },
  { name: "Spreadsheet and app integrations", group: "Data & access" },
  { name: "Automated testing", group: "Quality" },
  { name: "Staging environments", group: "Quality" },
  { name: "Cloud deployment", group: "Quality" },
  { name: "Monitoring and safe retries", group: "Quality" },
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
  id: "portal" | "cases";
  sector: string;
  title: string;
  summary: string;
  software: string[];
  automations: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "portal",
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
];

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

export const AUTOMATIONS = [
  {
    name: "Sheet to database sync",
    trigger: "Every hour, or on demand",
    body: "Mirrors a team's working spreadsheet into the product database. Matches names exactly, then by unique prefix, then by a single-character edit. Ambiguous rows are reported for a human, never guessed, and an empty read aborts the run without writing.",
    log: [
      "trigger  schedule · hourly at :20",
      "read     contact sheet · rows loaded",
      "match    exact → prefix → 1-edit",
      "flag     ambiguous names reported, not written",
      "upsert   contacts table · done",
    ],
  },
  {
    name: "Guarded email broadcast",
    trigger: "Admin presses send",
    body: "Sends one personalised email per recipient from the admin panel. Dry-run unless told otherwise, protected by a shared secret, paced so providers don't throttle it, with no auto-retry so a timeout can never send twice. Delivery status is written back per recipient.",
    log: [
      "trigger  webhook · secret verified",
      "check    every message validated",
      "guard    dry-run off · recipient count confirmed",
      "send     paced · one message at a time",
      "write    delivery status per recipient",
    ],
  },
  {
    name: "Lead qualification agent",
    trigger: "A form is submitted",
    body: "The workflow in the hero above. An AI agent reads the enquiry, enriches the company, scores the fit, updates the CRM, pings the team and drafts a reply for approval.",
    log: [
      "trigger  webhook · form received",
      "agent    enrich company · score fit",
      "crm      record created",
      "notify   team channel pinged",
      "draft    reply ready for approval",
    ],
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
