/**
 * Core business content. Language rule: describe what Dorsyven helps with
 * ("we help evaluate", "through qualified technical partners"). Never state
 * completed projects, customers, certifications or performance figures.
 */

export type Market = "industrial" | "life-sciences";

export const processStages = [
  {
    key: "discover",
    name: "Discover",
    summary: "Map the operation and locate the bottlenecks worth solving.",
    detail: "We review how work actually flows, where people wait, repeat, rehandle or recheck, and turn that into a short list of candidate tasks for automation.",
    output: "Output: a prioritized opportunity list with the operational data each one depends on.",
  },
  {
    key: "evaluate",
    name: "Evaluate",
    summary: "Test each opportunity against economics and practicality.",
    detail: "For the leading candidates we estimate costs, realizable savings and constraints, and, where needed, bring in qualified engineers for a feasibility review.",
    output: "Output: a go / revise / stop view for each opportunity, with stated assumptions.",
  },
  {
    key: "source",
    name: "Source",
    summary: "Define requirements and find suitable technology providers.",
    detail: "We translate the need into a written requirement (throughput, footprint, interfaces, safety, service) and identify manufacturers and integrators able to meet it.",
    output: "Output: a requirements brief and a qualified long list of providers.",
  },
  {
    key: "compare",
    name: "Compare",
    summary: "Read competing proposals on equal terms.",
    detail: "Supplier proposals rarely describe scope the same way. We normalize scope, exclusions, lifecycle costs and risk so you can compare like with like.",
    output: "Output: a side by side evaluation and a list of clarifying questions for each bidder.",
  },
  {
    key: "coordinate",
    name: "Coordinate",
    summary: "Keep procurement, suppliers and specialists aligned.",
    detail: "Through purchase, delivery, installation and acceptance we help track milestones, decisions and open issues across everyone involved.",
    output: "Output: a shared plan, decision log and acceptance checklist.",
  },
  {
    key: "optimize",
    name: "Optimize",
    summary: "Measure what changed and decide what comes next.",
    detail: "After deployment we compare actual results against the original assumptions and identify adjustments or follow on opportunities.",
    output: "Output: a post deployment review against the original business case.",
  },
] as const;

export type Application = {
  key: string;
  market: Market;
  name: string;
  short: string;
  what: string;
  fit: string[];
  evaluate: string[];
};

export const applications: Application[] = [
  // ---- Industrial
  { key: "cnc-tending", market: "industrial", name: "CNC machine tending", short: "Load and unload machine tools with a robot.",
    what: "A robot or collaborative arm loads raw stock into a CNC machine, removes finished parts and stages them, allowing machines to keep running across breaks, shifts or unattended hours.",
    fit: ["Repeat jobs with stable part families", "Cycle times long enough for one robot to serve one or more machines", "Shops where spindle time is lost waiting for an operator"],
    evaluate: ["Part size, weight and variety", "Fixturing and door / chuck automation interfaces", "Chip management and part presentation", "Safeguarding and risk assessment"] },
  { key: "palletizing", market: "industrial", name: "Robotic palletizing", short: "Build stable pallet loads at end of line.",
    what: "A robot stacks cases, bags or trays onto pallets in programmed patterns, taking a repetitive and physically demanding task away from people.",
    fit: ["High-volume end-of-line packaging", "Heavy or awkward cases", "Multiple SKUs with known pallet patterns"],
    evaluate: ["Case rate and peak throughput", "Number of SKUs and changeover method", "Floor space and pallet flow", "Load stability and wrapping integration"] },
  { key: "packaging", market: "industrial", name: "Packaging automation", short: "Pick, place, pack and case-pack products.",
    what: "Automated cells that erect cartons, pick products into trays or cases, and seal them, often combining robots, conveyors and vision.",
    fit: ["Consistent products and pack formats", "Lines limited by manual packing rate", "Operations seeking more consistent pack quality"],
    evaluate: ["Product variability and orientation", "Hygiene or washdown requirements", "Changeover frequency", "Upstream / downstream line speeds"] },
  { key: "material-handling", market: "industrial", name: "Material handling", short: "Move parts, totes and pallets between processes.",
    what: "Autonomous mobile robots, conveyors or robot transfers that move material between work cells, storage and shipping.",
    fit: ["Frequent, predictable internal transport routes", "Facilities where people spend time walking material", "Growing operations short on handling labor"],
    evaluate: ["Route map, distances and traffic", "Load types and handoff points", "Floor condition and facility layout", "Integration with WMS / MES, if any"] },
  { key: "machine-vision", market: "industrial", name: "Machine vision", short: "Cameras and software that locate and read parts.",
    what: "Vision systems guide robots to parts, read codes and verify presence or orientation, often the enabling technology for flexible automation.",
    fit: ["Parts arriving in variable positions", "Traceability and code-reading needs", "Verification steps done by eye today"],
    evaluate: ["Lighting and part surface conditions", "Required accuracy and cycle time", "Part and defect variation", "Data storage and traceability needs"] },
  { key: "inspection", market: "industrial", name: "Automated inspection", short: "Consistent measurement and defect detection.",
    what: "Vision, laser or tactile measurement integrated in-line or at a station to check dimensions and surface quality with consistent criteria.",
    fit: ["Critical-to-quality dimensions checked manually", "High-volume parts where sampling misses defects", "Customer documentation requirements"],
    evaluate: ["Tolerances and measurement capability", "Defect definitions and acceptance criteria", "False-reject tolerance", "Calibration and gauge studies"] },
  // ---- Life sciences
  { key: "lab-robotics", market: "life-sciences", name: "Laboratory robotics", short: "Robots that move labware between instruments.",
    what: "Robotic arms, plate movers and schedulers that connect instruments into a workcell, so multistep protocols can run with less manual handling.",
    fit: ["Multi instrument workflows run repeatedly", "Labs constrained by hands on time", "Protocols that benefit from consistent timing"],
    evaluate: ["Labware formats and instrument interfaces", "Scheduling software and integration effort", "Footprint, enclosure and environmental needs", "Validation expectations, where applicable"] },
  { key: "liquid-handling", market: "life-sciences", name: "Automated liquid handling", short: "Precise, repeatable pipetting at scale.",
    what: "Liquid handlers transfer, dilute and dispense volumes across tubes and microplates with programmable methods, from single channel to 96- or 384 channel heads.",
    fit: ["Repetitive plate-based pipetting", "Serial dilutions and normalizations", "Workflows where manual pipetting variability matters"],
    evaluate: ["Volume range and liquid classes", "Plate formats and deck capacity", "Tip usage and consumable costs", "Method development and verification effort"] },
  { key: "sample-prep", market: "life-sciences", name: "Sample preparation", short: "Standardize the steps before analysis.",
    what: "Automation of extraction, purification, normalization or library preparation steps that precede analytical measurement.",
    fit: ["Batch preparation with defined protocols", "Labs scaling sample numbers", "Steps with significant hands on time"],
    evaluate: ["Batch size and turnaround needs", "Reagent kits and compatibility", "Contamination control", "Sample tracking and data capture"] },
  { key: "scientific-equipment", market: "life-sciences", name: "Scientific equipment", short: "Source the right instrument for the work.",
    what: "Help defining requirements for readers, imagers, incubators, centrifuges and other instruments, and comparing options on capability and lifecycle cost.",
    fit: ["New lab setup or expansion", "Replacing aging instruments", "Teams comparing several vendors"],
    evaluate: ["Specification fit to the actual assay", "Service, support and parts availability", "Automation-readiness and data interfaces", "Total cost over expected life"] },
  { key: "assay-automation", market: "life-sciences", name: "Assay automation", short: "Run assays with consistent timing and handling.",
    what: "Integrating dispensing, incubation, washing and reading so assays execute with controlled timing, from small workcells to high-throughput screening systems.",
    fit: ["Established assays run at volume", "Screening campaigns", "Assays sensitive to timing variation"],
    evaluate: ["Assay steps and timing constraints", "Throughput target and plate density", "Reader and data pipeline integration", "Error recovery and walk away time"] },
  { key: "biomanufacturing", market: "life-sciences", name: "Biomanufacturing automation", short: "Process monitoring and handling in production.",
    what: "Automation around upstream and downstream bioprocessing (sampling, monitoring, material handling and data capture), evaluated within the facility's quality system.",
    fit: ["Process development scaling toward production", "Manual sampling or data transcription", "Operations planning capacity expansion"],
    evaluate: ["Applicable quality and regulatory requirements", "Single-use vs. stainless systems", "Data integrity and records", "Qualification and change-control effort"] },
];

export const markets = {
  industrial: {
    name: "Industrial Robotics",
    href: "/industries/industrial-robotics",
    tagline: "Build a more intelligent manufacturing operation.",
    intro: "For manufacturers evaluating robots, vision and material handling, from a first machine-tending cell to a plant-wide automation roadmap.",
    customers: ["Small and midsize manufacturers", "Precision machining and CNC shops", "Aerospace manufacturers", "Automotive component suppliers", "Packaging operations", "Food and beverage producers", "Industrial equipment makers", "Electronics manufacturers"],
    roles: ["Owners and CEOs", "COOs and operations directors", "Plant managers", "Manufacturing engineers", "Procurement managers"],
    benefits: ["Production capacity", "Labor productivity", "Equipment utilization", "Operating costs", "Quality consistency", "Workplace ergonomics", "Return on automation investment"],
  },
  "life-sciences": {
    name: "Life Sciences",
    href: "/industries/life-sciences",
    tagline: "Accelerating scientific progress through automation.",
    intro: "For laboratories and life sciences operations evaluating laboratory robotics, liquid handling and scientific equipment.",
    customers: ["Biotechnology companies", "Pharmaceutical companies", "Research laboratories", "Contract research organizations", "Contract manufacturing organizations", "Scientific instrument companies", "Medical device manufacturers", "Diagnostic laboratories"],
    roles: ["CEOs and CTOs", "Laboratory and research directors", "Operations executives", "Automation engineers", "Scientific procurement managers"],
    benefits: ["Experimental throughput", "Workflow reproducibility", "Less repetitive manual work", "Equipment utilization", "Research efficiency", "Operational scalability"],
  },
} as const;

export const solutions = [
  {
    slug: "automation-assessment",
    name: "Automation Assessment",
    stages: ["Discover", "Evaluate"],
    headline: "Find the automation opportunities worth pursuing.",
    summary: "A structured review of your operation that identifies candidate tasks, estimates the economics and, where needed, includes feasibility input from qualified engineers.",
    description: "Automation opportunity assessment for manufacturers and laboratories: identify bottlenecks, estimate payback and test feasibility before committing to equipment.",
    for: ["Organizations unsure where automation would pay back", "Teams preparing a capital request", "Operations that have received a quote and want an independent view of the need"],
    steps: [
      { title: "Scoping conversation", text: "We agree the processes in scope, the decision you need to make and the data available." },
      { title: "Operational review", text: "Walkthrough (on site or remote) of the process, with cycle times, volumes, staffing patterns and quality data where available." },
      { title: "Opportunity screening", text: "Candidate tasks are scored on technical fit, economic potential, risk and disruption." },
      { title: "Economic model", text: "For leading candidates we build an explicit model of costs, realizable savings and payback, with every assumption written down." },
      { title: "Feasibility input", text: "Where technical uncertainty is material, qualified engineering partners review feasibility. We tell you when this is needed and why." },
      { title: "Recommendation", text: "A concise report: what to pursue, what to defer, and what to investigate further." },
    ],
    deliverables: ["Prioritized opportunity list", "Assumption documented economic model", "Feasibility notes or engineer supported review, where scoped", "Recommended next steps and requirement outline"],
  },
  {
    slug: "technology-procurement",
    name: "Technology Procurement",
    stages: ["Source", "Compare"],
    headline: "Specify it clearly. Source it widely. Compare it fairly.",
    summary: "We help turn an automation need into a written requirement, identify suitable manufacturers and integrators, and evaluate their proposals on equal terms.",
    description: "Industrial robot sourcing, laboratory automation and scientific equipment procurement support: requirements definition, supplier identification and independent proposal comparison.",
    for: ["Buyers who need to reach beyond a single vendor", "Teams comparing proposals with different scopes", "Organizations buying automation for the first time"],
    steps: [
      { title: "Requirement definition", text: "Throughput, part or sample range, footprint, utilities, interfaces, safety expectations, service and acceptance criteria." },
      { title: "Market scan", text: "Identify manufacturers, integrators and distributors suited to the requirement and your region." },
      { title: "Request for proposal", text: "Structured RFQ / RFP so suppliers respond to the same scope." },
      { title: "Proposal normalization", text: "Align scope, exclusions, options, lifecycle costs, lead times and warranty across bids." },
      { title: "Clarification", text: "Targeted questions to each bidder; site visits or demonstrations where useful." },
      { title: "Selection support", text: "A side by side evaluation to support your decision. You make the final selection and contract directly." },
    ],
    deliverables: ["Requirements brief", "Supplier long list and shortlist rationale", "RFQ / RFP package", "Normalized proposal comparison"],
  },
  {
    slug: "project-coordination",
    name: "Project Coordination",
    stages: ["Coordinate", "Optimize"],
    headline: "Keep every party moving toward the same acceptance test.",
    summary: "From purchase order to acceptance and post deployment review, we help coordinate suppliers, specialists and internal teams around one plan.",
    description: "Automation project coordination: milestone tracking, supplier coordination, acceptance planning and post deployment review for robotics and laboratory automation projects.",
    for: ["Organizations without a dedicated automation project manager", "Projects spanning several suppliers", "Teams that want an outside check on progress"],
    steps: [
      { title: "Plan", text: "Milestones, responsibilities and dependencies across supplier, integrator and your team." },
      { title: "Readiness", text: "Site, utilities, network, training and change management readiness tracked ahead of delivery." },
      { title: "Supplier coordination", text: "Regular status, decision log and issue tracking with every party." },
      { title: "Acceptance", text: "Factory and site acceptance criteria agreed in advance and tracked to closure." },
      { title: "Post deployment review", text: "Actual performance compared with the original business case." },
      { title: "Continuous improvement", text: "Adjustments and follow on opportunities identified from real operating data." },
    ],
    deliverables: ["Project plan and RACI", "Decision and issue log", "Acceptance checklist", "Post deployment review"],
  },
] as const;

export const industrialFaq = [
  { q: "Does Dorsyven manufacture or install robots?", a: "No. Dorsyven is an advisory and procurement facilitation company. We help you evaluate, specify and source equipment. Design, installation, safeguarding and programming are performed by qualified manufacturers, integrators and engineers." },
  { q: "Which robot brands do you work with?", a: "We are not tied to a single manufacturer. Our aim is to identify providers suited to your requirement. Any commercial relationship we have with a provider that is relevant to your project will be disclosed to you." },
  { q: "How do you get paid?", a: "Depending on the engagement: a fixed fee for an assessment or proposal evaluation, a coordination or advisory fee, and, in some cases, disclosed compensation from a provider. We will always tell you how we are being paid before you rely on our recommendation." },
  { q: "Is a small shop too small for automation?", a: "Not necessarily. Collaborative robots and standardized cells have lowered the entry point, but whether automation pays back depends on your volumes, mix and labor situation. An assessment is designed to answer that question honestly, including when the answer is 'not yet'." },
  { q: "What about safety?", a: "Robot systems require a risk assessment and appropriate safeguarding under applicable standards (for example ISO 10218 and ANSI/A3 R15.06). We make sure safety requirements appear in the specification; the assessment and design are carried out by qualified professionals." },
  { q: "Are the ROI calculator results reliable?", a: "They are illustrative. The calculator applies standard simple payback arithmetic to your inputs. Real projects require validated cost and savings estimates and appropriate financial analysis." },
];

export const labFaq = [
  { q: "Does Dorsyven run laboratory work or handle samples?", a: "No. We do not perform laboratory testing, handle samples or provide clinical services. We help evaluate and source automation and equipment for organizations that do." },
  { q: "Can you help in regulated environments?", a: "We can make sure applicable requirements (for example data integrity expectations such as 21 CFR Part 11, where relevant) are captured in requirements and proposals. Qualification, validation and compliance decisions remain with your quality organization and qualified specialists." },
  { q: "What information should we share in an initial inquiry?", a: "Only a general description of the workflow and goals. Please do not send patient information, proprietary sequences, confidential protocols or other sensitive data through our website forms." },
  { q: "Do you favor specific instrument vendors?", a: "No single vendor. If we have any commercial relationship relevant to your project, we disclose it before you rely on our input." },
];
