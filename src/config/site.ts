/**
 * Brand + site configuration. Single source of truth for names, navigation
 * and contact routes. Do not add addresses, phone numbers, emails or social
 * accounts here until they are verified and owned by Dorsyven Industries.
 */
export const site = {
  legalName: "Dorsyven Industries",
  brand: "DORSYVEN",
  tagline: "Engineering human progress.",
  headline: "Engineering the next era of human progress.",
  description:
    "Dorsyven Industries helps organizations identify, evaluate and source advanced automation technologies across manufacturing and life sciences.",
  founder: "Davon Dorsey",
  region: "Southern California, United States",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  /** Verified social profiles only. Empty until accounts exist. */
  social: [] as { label: string; href: string }[],
} as const;

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; columns: { heading: string; links: NavLink[] }[] };

export const mainNav: NavGroup[] = [
  {
    label: "Industries",
    href: "/industries",
    intro: "Two specialized markets under one engineering discipline.",
    columns: [
      {
        heading: "Markets",
        links: [
          { label: "Industrial Robotics", href: "/industries/industrial-robotics", description: "Machine tending, palletizing, inspection and material handling for manufacturers." },
          { label: "Life Sciences", href: "/industries/life-sciences", description: "Laboratory robotics, liquid handling and scientific equipment sourcing." },
        ],
      },
      {
        heading: "Overview",
        links: [{ label: "All industries", href: "/industries", description: "How the two markets connect." }],
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    intro: "Discover → Evaluate → Source → Compare → Coordinate → Optimize.",
    columns: [
      {
        heading: "Services",
        links: [
          { label: "Automation Assessment", href: "/solutions/automation-assessment", description: "Find and size the opportunities worth pursuing." },
          { label: "Technology Procurement", href: "/solutions/technology-procurement", description: "Requirements, supplier search and proposal comparison." },
          { label: "Project Coordination", href: "/solutions/project-coordination", description: "Keep suppliers, specialists and your team aligned." },
        ],
      },
      {
        heading: "Tools",
        links: [
          { label: "Automation ROI calculator", href: "/industries/industrial-robotics#roi", description: "An illustrative payback model." },
          { label: "All solutions", href: "/solutions" },
        ],
      },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
    intro: "How data, AI and engineering judgment inform automation decisions.",
    columns: [
      {
        heading: "Approach",
        links: [
          { label: "Decision framework", href: "/technology", description: "From operational data to deployment planning." },
          { label: "Partner ecosystem", href: "/partners", description: "Manufacturers, integrators and specialists." },
        ],
      },
    ],
  },
  {
    label: "Insights",
    href: "/insights",
    intro: "Practical guides on automation, procurement and laboratory technology.",
    columns: [
      {
        heading: "Guides",
        links: [
          { label: "Evaluating automation ROI", href: "/insights/evaluating-automation-roi" },
          { label: "Before you buy an industrial robot", href: "/insights/before-you-buy-an-industrial-robot" },
          { label: "Understanding laboratory automation", href: "/insights/understanding-laboratory-automation" },
          { label: "All insights", href: "/insights" },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    intro: "An early stage company building toward industrial and scientific infrastructure.",
    columns: [
      {
        heading: "Company",
        links: [
          { label: "About Dorsyven", href: "/about" },
          { label: "Partnerships", href: "/partners" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Industries",
    links: [
      { label: "Industrial Robotics", href: "/industries/industrial-robotics" },
      { label: "Life Sciences", href: "/industries/life-sciences" },
      { label: "Overview", href: "/industries" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Automation Assessment", href: "/solutions/automation-assessment" },
      { label: "Technology Procurement", href: "/solutions/technology-procurement" },
      { label: "Project Coordination", href: "/solutions/project-coordination" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Technology", href: "/technology" },
      { label: "Partners", href: "/partners" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Start a Project", href: "/start-project" },
      { label: "Explore Partnerships", href: "/partners#inquiry" },
      { label: "General inquiry", href: "/contact" },
    ],
  },
];
