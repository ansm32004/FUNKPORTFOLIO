// Single source of truth for every case study on the portfolio.
// Order here = order on the homepage grid and in the admin panel.
export const CASE_STUDIES = [
  {
    id: "till",
    title: "Till",
    adminTitle: "👛 Till — Money That Lasts the Month",
    category: "Mobile & FinTech",
    subtitle: "A money app that turns dollars into days",
    description:
      "A money app concept for teenagers aged 16–19 that answers one question — will I make it to the next allowance? — with a 3D coin-purse character whose body shows how much of the month is covered.",
    adminDesc: "Teen money app concept with a coin-purse gauge character that turns balances into days.",
    tag: "Case study",
    note: "bg-note-lime",
    year: "2026",
    angle: "-rotate-[0.5deg]",
    link: "/case-study/till",
  },
  {
    id: "employee-dash",
    title: "Employee Dash",
    adminTitle: "💼 Employee Dash — Unified Growth",
    category: "L&D Platform",
    subtitle: "Connecting learning, coaching, and reflection",
    description:
      "A desktop-first employee growth platform that unifies long-term progression, task execution, modular learning, coaching, and contextual AI reflection into a coherent workspace.",
    adminDesc: "Desktop employee growth platform bringing goals, tasks, learning, and coaching into one workspace.",
    tag: "Concept",
    note: "bg-note-blue",
    year: "2026",
    angle: "rotate-[0.6deg]",
    link: "/case-study/employee-dash",
  },
  {
    id: "govt-election",
    title: "Election Event Reporting",
    adminTitle: "🗳️ Govt Election Event Reporting",
    category: "GIS Analytics",
    subtitle: "Geospatial monitoring & verification at scale",
    description:
      "A high-scale geospatial analytics dashboard designed to validate field report authenticity, detect outside-boundary location activity, and track activity density across 4 administrative tiers.",
    adminDesc: "Geospatial analytics dashboard verifying field report authenticity across administrative levels.",
    tag: "Case study",
    note: "bg-note-yellow",
    year: "2025",
    angle: "-rotate-[0.8deg]",
    link: "/case-study/govt-election",
  },
  {
    id: "vammy",
    title: "Vammy",
    adminTitle: "🦇 Vammy — The Finance Buddy",
    category: "Mobile & FinTech",
    subtitle: "A finance tracking app that actually cares",
    description:
      "Modern, intuitive finance tracking mobile app built around Vammy, a vampire mascot gauge that gives real-time visual feedback on monthly spending & budgets.",
    adminDesc: "Intuitive finance tracking app with mascot gauge giving visual feedback on spending.",
    tag: "Case study",
    note: "bg-note-pink",
    year: "2025",
    angle: "rotate-[0.4deg]",
    link: "/case-study/vammy",
  },
];

export const CASE_STUDY_SLUGS = CASE_STUDIES.map((cs) => cs.id);

/** Build a visibility map where every case study has the same value. */
export function visibilityMap(value = true) {
  return Object.fromEntries(CASE_STUDY_SLUGS.map((slug) => [slug, value]));
}
