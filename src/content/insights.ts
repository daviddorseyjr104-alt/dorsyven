/**
 * Dorsyven Insights — introductory guides.
 * Editorial rules: no invented statistics, studies, authors or dates. Factual
 * references point to real standards bodies and publications; claims are kept
 * general where a figure would need a citation. Byline is the company until
 * named authors are agreed. Articles carry no publication date until published.
 */
export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "table"; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  category: "Robotics" | "Life sciences" | "Industrial automation" | "Technology procurement" | "Engineering";
  summary: string;
  readMinutes: number;
  body: Block[];
  sources?: { label: string; href?: string }[];
};

export const articles: Article[] = [
  {
    slug: "evaluating-automation-roi",
    title: "How manufacturers can evaluate automation ROI",
    category: "Industrial automation",
    summary: "A practical framework for estimating payback without double counting benefits, and for knowing when simple payback is not enough.",
    readMinutes: 7,
    body: [
      { t: "p", text: "Most automation decisions start with one question: how long until it pays for itself? Answering it well is less about the formula, which is simple, and more about the discipline of the inputs." },
      { t: "h2", text: "Start with the installed cost, not the robot price" },
      { t: "p", text: "The robot arm is often a minority of the total project cost. A credible estimate of installed cost includes:" },
      { t: "ul", items: ["The robot or machine and its controller", "End of arm tooling, fixtures and part presentation", "Safeguarding: fencing, scanners, interlocks and the risk assessment itself", "Integration engineering, programming and commissioning", "Facility work, power, air, network, foundations or floor preparation", "Training, spare parts and production lost during installation"] },
      { t: "h2", text: "Separate the two kinds of benefit" },
      { t: "p", text: "Automation creates value in two distinct ways, and confusing them is the most common source of inflated business cases." },
      { t: "h3", text: "1. Cost avoided" },
      { t: "p", text: "Labor and related costs that genuinely stop being incurred, or labor hours that are redeployed to work that would otherwise require additional hiring. If an operator is simply moved to another task that was already covered, there is no saving." },
      { t: "h3", text: "2. Contribution from additional output" },
      { t: "p", text: "If automation adds capacity that you can actually sell, the benefit is the contribution margin of those extra units: revenue minus their variable costs. It is not the revenue, and it only exists if demand exists." },
      { t: "quote", text: "Count each dollar of benefit once. If extra units are produced by the same hours you already counted as saved, you cannot claim both." },
      { t: "h2", text: "Subtract the costs automation adds" },
      { t: "p", text: "Maintenance contracts, spare parts, consumables such as grippers or vacuum cups, software subscriptions, energy and the engineering time needed to keep the cell productive all recur every year." },
      { t: "h2", text: "Adjust for realistic utilization" },
      { t: "p", text: "A cell rarely runs at its theoretical rate. Changeovers, upstream starvation, part shortages and learning curves all reduce the realized benefit. Applying a utilization factor to benefits estimated at full planned operation keeps the model honest." },
      { t: "h2", text: "The arithmetic" },
      { t: "table", head: ["Measure", "Formula"], rows: [
        ["Annual net benefit", "Utilization × (labor savings + additional contribution) − maintenance − operating expenses"],
        ["Simple payback", "Installed cost ÷ annual net benefit"],
        ["Annual simple ROI", "Annual net benefit ÷ installed cost"],
        ["Five year cumulative net benefit", "5 × annual net benefit − installed cost"],
      ] },
      { t: "h2", text: "Know the limits of simple payback" },
      { t: "p", text: "Simple payback ignores the time value of money, taxes and depreciation, financing costs, residual value and the fact that benefits often ramp up rather than arriving in full on day one. For material investments, your finance team will typically want a discounted cash flow view such as net present value or internal rate of return. Simple payback is a screening tool: useful for deciding which ideas deserve deeper analysis." },
      { t: "h2", text: "A checklist before you rely on the number" },
      { t: "ol", items: ["Is every cost item in the installed cost supported by a quote or a reasoned estimate?", "Is every labor saving tied to a real change in staffing or hiring plans?", "Is additional contribution backed by demand you can sell into?", "Have recurring costs been included?", "Has utilization been set from evidence rather than optimism?", "Has the result been sense checked against what similar operations have experienced?"] },
      { t: "p", text: "Dorsyven's ROI calculator applies exactly these formulas to your inputs. It is illustrative, the value is in testing assumptions, not in the output itself." },
    ],
  },
  {
    slug: "before-you-buy-an-industrial-robot",
    title: "What to consider before purchasing an industrial robot",
    category: "Robotics",
    summary: "The questions that matter more than payload and reach: process fit, part presentation, safety, integration and support.",
    readMinutes: 8,
    body: [
      { t: "p", text: "Robot specification sheets emphasize payload, reach and repeatability. Those numbers matter, but projects more often succeed or fail on everything around the robot." },
      { t: "h2", text: "1. Is the process stable enough to automate?" },
      { t: "p", text: "Automation rewards consistency. Before choosing hardware, document the task: the parts or products involved, how much they vary, how they arrive, and what a 'good' outcome looks like. If the process changes every week or relies on judgment that has never been written down, that work comes first." },
      { t: "h2", text: "2. How will parts be presented?" },
      { t: "p", text: "A robot needs to find what it is picking. Options range from precision fixtures and trays to vision guided picking from less structured presentation. Part presentation frequently drives more cost and risk than the robot itself." },
      { t: "h2", text: "3. Collaborative or industrial?" },
      { t: "p", text: "Collaborative robots are designed to operate with reduced safeguarding in suitable applications, typically at lower speeds and payloads. Traditional industrial robots are faster and stronger but generally require guarding. The right choice depends on a risk assessment of the specific application, not the robot category alone. A collaborative robot holding a sharp or heavy part may still need safeguarding." },
      { t: "h2", text: "4. Safety is a system property" },
      { t: "p", text: "Safety requirements for industrial robots and robot systems are set out in ISO 10218 (parts 1 and 2), adopted in the United States as ANSI/A3 R15.06. Guidance for collaborative operation has been published as ISO/TS 15066. These standards place responsibility on the integrated system, which is why a documented risk assessment by qualified people is part of every responsible project." },
      { t: "h2", text: "5. Integration and interfaces" },
      { t: "ul", items: ["How will the robot communicate with machines, PLCs, conveyors or vision?", "Do machine doors, chucks or vises need automation?", "What data needs to be captured, and where does it go?", "Who will own programming changes after go live?"] },
      { t: "h2", text: "6. Who supports it at 2 a.m.?" },
      { t: "p", text: "Ask every supplier about local service coverage, spare parts lead times, remote support, training and the expected path for program changes. A slightly less capable system with strong local support can outperform a better one without it." },
      { t: "h2", text: "7. Define acceptance before you buy" },
      { t: "p", text: "Agree measurable acceptance criteria (cycle time, uptime over a defined run, quality results, safety validation) in the purchase documents. It aligns everyone on what 'done' means." },
      { t: "h2", text: "Questions to put to every supplier" },
      { t: "ol", items: ["What exactly is included in, and excluded from, your scope?", "What assumptions have you made about our parts, process and facility?", "What does the risk assessment and safeguarding plan look like?", "What is the commissioning plan and acceptance test?", "What are the recurring costs after year one?", "Who are the people who will support us, and where are they based?"] },
    ],
    sources: [
      { label: "ISO 10218-1 / ISO 10218-2: Robotics: Safety requirements (International Organization for Standardization)", href: "https://www.iso.org/" },
      { label: "ANSI/A3 R15.06 · Industrial Robots and Robot Systems: Safety Requirements (Association for Advancing Automation)", href: "https://www.automate.org/" },
      { label: "OSHA Technical Manual, Section IV, Chapter 4: Industrial Robot Systems and Industrial Robot System Safety", href: "https://www.osha.gov/otm/section-4-safety-hazards/chapter-4" },
    ],
  },
  {
    slug: "understanding-laboratory-automation",
    title: "Understanding laboratory automation",
    category: "Life sciences",
    summary: "From benchtop liquid handlers to integrated workcells: what each layer does, and how to decide how far to go.",
    readMinutes: 7,
    body: [
      { t: "p", text: "Laboratory automation is not one technology but a set of layers. Understanding them helps teams avoid both underinvesting in repetitive work and overinvesting in complexity they cannot support." },
      { t: "h2", text: "Layer 1: Automated instruments" },
      { t: "p", text: "Many instruments (plate readers, washers, dispensers, centrifuges) already automate a single step. The question is usually how they are loaded and how their data is captured." },
      { t: "h2", text: "Layer 2: Liquid handling" },
      { t: "p", text: "Liquid handlers automate pipetting: transfers, dilutions, normalization and plate reformatting. Systems range from single channel benchtop units to deck based platforms with 8-, 96- or 384 channel heads. Key questions are volume range, the liquids involved, the labware used and how methods will be developed and verified." },
      { t: "h2", text: "Layer 3: Integrated workcells" },
      { t: "p", text: "Robotic arms or plate movers connect several instruments, with scheduling software coordinating the sequence. This allows longer protocols to run with less hands on time, often overnight. It also introduces integration, maintenance and software ownership requirements that must be planned for." },
      { t: "h2", text: "Layer 4: Data and orchestration" },
      { t: "p", text: "As physical automation grows, the bottleneck often shifts to data: sample tracking, instrument outputs, and their connection to a LIMS or ELN. Interface standards such as SiLA 2 aim to make instruments easier to integrate and control." },
      { t: "h2", text: "Labware standards matter" },
      { t: "p", text: "Microplate dimensions are standardized (ANSI SLAS 1 through 4, originally published by the Society for Biomolecular Screening), which is what allows plates to move between instruments from different manufacturers. Confirming labware compatibility early prevents expensive surprises." },
      { t: "h2", text: "How far should you go?" },
      { t: "ul", items: ["Automate steps that are repetitive, well defined and run at volume.", "Keep exploratory, frequently changing work flexible.", "Plan for method development and verification time, it is real work.", "Plan who owns the system: maintenance, software updates and troubleshooting."] },
      { t: "h2", text: "Regulated environments" },
      { t: "p", text: "Where work falls under quality regulations, requirements such as qualification, change control and electronic records rules (for example 21 CFR Part 11 in the United States) shape what can be bought and how it is implemented. These belong in the requirement from the start and should be handled with your quality organization." },
    ],
    sources: [
      { label: "SLAS: Society for Laboratory Automation and Screening: microplate standards (ANSI SLAS 1-2004 through 4-2004)", href: "https://www.slas.org/" },
      { label: "SiLA Consortium: SiLA 2 standard", href: "https://sila-standard.com/" },
      { label: "U.S. FDA: 21 CFR Part 11, Electronic Records; Electronic Signatures", href: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" },
    ],
  },
  {
    slug: "comparing-automation-supplier-proposals",
    title: "How to compare automation supplier proposals",
    category: "Technology procurement",
    summary: "Why the lowest price is often not the lowest cost, and a method for comparing proposals that describe different things.",
    readMinutes: 6,
    body: [
      { t: "p", text: "Automation proposals are notoriously hard to compare. Two suppliers can quote the same task with different assumptions, scopes and risk allocations. Here is a method to put them on equal footing." },
      { t: "h2", text: "1. Start from your requirement, not their proposal" },
      { t: "p", text: "Write down what you need before proposals arrive: throughput, part range, interfaces, safety expectations, service, training and acceptance criteria. Every proposal is then assessed against that list." },
      { t: "h2", text: "2. Build a scope matrix" },
      { t: "p", text: "List every scope element down the side and each supplier across the top. Mark each element as included, excluded, optional or unclear. Exclusions are where costs hide. Common examples are safeguarding, facility work, rigging, programming changes and training." },
      { t: "h2", text: "3. Normalize the price" },
      { t: "p", text: "Add the cost of each excluded element you will need to buy anyway, using a consistent estimate. Then add recurring costs over a defined period: maintenance, consumables, software and support." },
      { t: "table", head: ["Element", "Supplier A", "Supplier B", "Supplier C"], rows: [
        ["Robot and controller", "Included", "Included", "Included"],
        ["Tooling and fixtures", "Included", "Optional", "Included"],
        ["Safeguarding", "Excluded", "Included", "Included"],
        ["Commissioning and training", "Included", "Unclear", "Included"],
        ["Year 2+ support", "Quoted", "Not quoted", "Quoted"],
      ] },
      { t: "p", text: "Illustrative example only, not based on real suppliers." },
      { t: "h2", text: "4. Assess risk, not just cost" },
      { t: "ul", items: ["Has the supplier done similar applications? Ask for evidence you can verify.", "What assumptions have they made about your parts or process?", "What happens if the cell misses the acceptance criteria?", "How strong is local support?", "Is the lead time realistic and committed?"] },
      { t: "h2", text: "5. Clarify, then decide" },
      { t: "p", text: "Send each supplier specific clarifying questions and ask for revised pricing on a common scope where possible. The best decisions usually come from the second round of proposals, not the first." },
    ],
  },
  {
    slug: "convergence-of-robotics-and-scientific-discovery",
    title: "The convergence of robotics and scientific discovery",
    category: "Engineering",
    summary: "Why the disciplines of the factory floor and the laboratory are moving closer together, and what that means for organizations in both.",
    readMinutes: 5,
    body: [
      { t: "p", text: "For decades, industrial automation and laboratory automation developed separately. Factories optimized for volume and repeatability; laboratories prized flexibility and expert judgment. The boundary is becoming less distinct." },
      { t: "h2", text: "Shared building blocks" },
      { t: "p", text: "Robotic arms, machine vision, motion control, scheduling software and sensor data appear in both settings. A collaborative robot tending a CNC machine and one moving microplates between instruments solve related problems: presentation, handling, timing and error recovery." },
      { t: "h2", text: "Laboratories adopting manufacturing discipline" },
      { t: "p", text: "As some laboratory workflows scale, they benefit from ideas long familiar in manufacturing: standard work, defined interfaces, throughput analysis and preventive maintenance." },
      { t: "h2", text: "Manufacturing adopting scientific methods" },
      { t: "p", text: "Conversely, modern manufacturing increasingly relies on measurement, experimentation and data analysis to improve processes, approaches familiar to any laboratory." },
      { t: "h2", text: "The role of AI" },
      { t: "p", text: "AI techniques are being explored to plan experiments, interpret images and sensor data, and adapt robotic behavior. Some research groups describe 'self driving laboratories' that combine automated execution with algorithmic experiment selection. These remain areas of active research and development, and their practical value varies widely by application." },
      { t: "h2", text: "Why it matters for buyers" },
      { t: "ul", items: ["Expertise transfers: integration, safety and data skills apply across both domains.", "Supplier landscapes overlap, which widens the options for some projects.", "Decision quality depends on clear requirements and honest economics in either setting."] },
      { t: "p", text: "Dorsyven Industries was founded on this convergence: one discipline of evaluation, sourcing and coordination, applied to two specialized markets." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
