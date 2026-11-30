/**
 * DeliveryPulse — DGRF Dual-Mode Diagnostic Engine (Project & Product)
 * 
 * Implements:
 * - Step 1: Governance Mode Selection ('project' | 'product')
 * - Step 2: Lifecycle Phase Calibration (4 Project Phases vs. 4 Product Phases)
 * - Step 3: Interactive Questionnaires (D1-D5 & O1-O5 for Project; G1-G5 & P1-P5 for Product)
 * - Step 4: Real-Time Calculation & Nonlinear Penalty Engines:
 *   Project Penalty: If (D1 === 25 && D2 >= 13) { PrjGov = Math.min(100, rawPrjGov + 10); }
 *   Product Penalty: If (P1 === 25 && P4 >= 14) { PrdDel = Math.min(100, rawPrdDel + 12); } // Blind Leaky Bucket Penalty
 * 
 * Quadrants:
 * - Project: Q1: Systemic Fragility | Q2: Fragile Governance | Q3: Resilient Equilibrium | Q4: Execution Constraint
 * - Product: Q1: Death Spiral | Q2: Zombie Product | Q3: Product-Led Engine | Q4: Platform Bottleneck
 * 
 * Author: Ali Maleki (MBA, PMP)
 */

export type GovernanceMode = 'project' | 'product';

export type ProjectPhase =
  | 'inception'
  | 'procurement'
  | 'execution'
  | 'cutover';

export type ProductPhase =
  | 'discovery'
  | 'pmf'
  | 'scale'
  | 'maturity';

export interface PhaseDefinition {
  id: string;
  name: string;
  subtitle: string;
  focus: string;
}

export const PROJECT_PHASES: PhaseDefinition[] = [
  {
    id: 'inception',
    name: 'Inception & Chartering',
    subtitle: 'Phase 1',
    focus: 'Sponsor mandate & scope baseline definition',
  },
  {
    id: 'procurement',
    name: 'Procurement & Architecture',
    subtitle: 'Phase 2',
    focus: 'Vendor terms, milestone definitions, tech debt',
  },
  {
    id: 'execution',
    name: 'Mid-Flight Execution / Build',
    subtitle: 'Phase 3',
    focus: 'Change-order churn, sprint velocity, burn rate',
  },
  {
    id: 'cutover',
    name: 'Integration & Cutover / UAT',
    subtitle: 'Phase 4',
    focus: 'Defect backlogs, operational readiness, stakeholder panic',
  },
];

export const PRODUCT_PHASES: PhaseDefinition[] = [
  {
    id: 'discovery',
    name: '0-to-1 Discovery & Validation',
    subtitle: 'Horizon 1',
    focus: 'Problem-solution fit, discovery cadence, roadmap flexibility',
  },
  {
    id: 'pmf',
    name: 'Product-Market Fit & Early Traction',
    subtitle: 'Horizon 2',
    focus: 'Retention curves, cohort churn, feature bloat',
  },
  {
    id: 'scale',
    name: 'Scale & Market Expansion',
    subtitle: 'Horizon 3',
    focus: 'Unit economics, CAC/LTV, cross-team coupling, cognitive overload',
  },
  {
    id: 'maturity',
    name: 'Maturity & Architectural Debt',
    subtitle: 'Horizon 4',
    focus: 'Platform refactoring, legacy drag, growth plateau',
  },
];

export interface DimensionOption<T extends number = number> {
  value: T;
  level: 0 | 1 | 2 | 3;
  label: string;
  description: string;
  criteria: string;
}

export interface DimensionDef<T extends number = number> {
  code: string;
  name: string;
  category: 'gov' | 'del';
  maxPoints: number;
  weightLabel: string;
  focusArea: string;
  options: DimensionOption<T>[];
}

// =========================================================================
// 1. ENTERPRISE PROJECT MODE: PART 1 STRUCTURAL GOVERNANCE (PrjGov, D1–D5)
// =========================================================================

export const PROJECT_D1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'D1',
  name: 'Decision Authority & Executive Mandate',
  category: 'gov',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Sponsorship & Decision Latency',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Single Accountable Executive',
      description: 'Single accountable executive with full budget and veto power.',
      criteria: 'Weekly steering cadence with immediate decision turnaround on all escalated blockers.',
    },
    {
      value: 8,
      level: 1,
      label: 'Clear Sponsor with Structured Cadence',
      description: 'Clear sponsor, weekly cadence, structured escalation.',
      criteria: 'Decisions resolved within 3-5 business days; minor cross-functional consensus friction.',
    },
    {
      value: 16,
      level: 2,
      label: 'Steering Committee with Diffuse Authority',
      description: 'Steering committee with diffuse accountability; deferred decisions.',
      criteria: 'Decisions require multi-departmental consensus; critical blockers delayed by >2 weeks.',
    },
    {
      value: 25,
      level: 3,
      label: 'Absent / Paralyzed Sponsor',
      description: 'Absent/paralyzed sponsor; multi-committee gridlock; rogue decisions.',
      criteria: 'Steering meetings canceled; no single authority can approve scope changes or release contingency.',
    },
  ],
};

export const PROJECT_D2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'D2',
  name: 'Procurement Architecture & Vendor Risk Allocation',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Contract Structure & Vendor Alignment',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Outcome-Aligned / Shared-Risk Contract',
      description: 'Outcome-aligned / shared-risk milestone contract.',
      criteria: 'Vendor margin tied directly to working production capabilities and acceptance criteria.',
    },
    {
      value: 7,
      level: 1,
      label: 'Capped T&M with Quality Gate Sign-Offs',
      description: 'Capped T&M with quality gate sign-offs.',
      criteria: 'Not-to-exceed ceiling with mandatory architectural reviews before billing increments.',
    },
    {
      value: 13,
      level: 2,
      label: 'T&M Without Scope Ceiling',
      description: 'Time & Materials without scope ceiling; vendor friction.',
      criteria: 'Invoicing based solely on developer hours logged rather than verified software deliverables.',
    },
    {
      value: 20,
      level: 3,
      label: 'Cost-Plus / Open T&M with Misaligned Profit',
      description: 'Cost-plus or open T&M; vendor profit incentive tied to delays.',
      criteria: 'Active legal disputes over change requests; vendor withholding key IP or senior resources.',
    },
  ],
};

export const PROJECT_D3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'D3',
  name: 'Scope Governance & Baseline Integrity',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Change Control & Scope Baseline',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Zero-Sum Trade-off Governance',
      description: 'Zero-sum trade-off governance; formal gate for any scope addition.',
      criteria: 'Every new feature addition requires equal descoping or explicit sponsor budget release.',
    },
    {
      value: 7,
      level: 1,
      label: 'Impact Verification Required',
      description: 'Impact verification required before acceptance.',
      criteria: 'CCB meets bi-weekly; proposed changes analyzed for critical path impact before approval.',
    },
    {
      value: 14,
      level: 2,
      label: 'Permissive Change Control',
      description: 'Permissive change control; scope creep masked as refinement.',
      criteria: 'Backlog grows unbounded; sprint commitments broken to accommodate mid-flight requests.',
    },
    {
      value: 20,
      level: 3,
      label: 'Uncontrolled Backdoor Creep',
      description: 'Uncontrolled backdoor creep; political feature insertions without budget.',
      criteria: 'No baseline exists; engineering accepts direct offline tasks from executive sponsors.',
    },
  ],
};

export const PROJECT_D4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'D4',
  name: 'Contingency & Reserve Governance',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Financial Reserves & Risk Absorption',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Ring-Fenced Reserve (>20%)',
      description: 'Ring-fenced reserve (>20%) controlled solely by sponsor.',
      criteria: 'Dedicated financial buffer explicitly allocated for known unknowns and technical volatility.',
    },
    {
      value: 7,
      level: 1,
      label: 'Standard Reserve (10–15%)',
      description: 'Standard reserve (10–15%) with planned drawdowns.',
      criteria: 'Reserve tracked against program risk register with periodic actuarial reviews.',
    },
    {
      value: 14,
      level: 2,
      label: 'Depleted Reserve (<5%)',
      description: 'Depleted reserve (<5%); emergency requests needed for blockers.',
      criteria: 'Contingency spent on early baseline errors; zero absorption capacity remaining.',
    },
    {
      value: 20,
      level: 3,
      label: 'Zero Buffer / Optimistic Budgeting',
      description: 'Zero buffer; optimistic budgeting; zero contingency absorption.',
      criteria: 'Budget assumes 100% ideal conditions; any technical defect causes immediate financial overrun.',
    },
  ],
};

export const PROJECT_D5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'D5',
  name: 'Architectural Complexity & Legacy Drag',
  category: 'gov',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'System Coupling & Technical Architecture',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Decoupled Modular Architecture',
      description: 'Decoupled modular services; isolated interfaces.',
      criteria: 'Components can be built, tested, and deployed independently without lockstep coordination.',
    },
    {
      value: 5,
      level: 1,
      label: 'Bounded Monolith with Clean APIs',
      description: 'Bounded monolith; clean integration points.',
      criteria: 'Controlled dependencies; well-structured schema boundaries with minimal cross-service leaking.',
    },
    {
      value: 10,
      level: 2,
      label: 'Synchronous Legacy Dependencies',
      description: 'Synchronous legacy dependencies; cross-system blocking.',
      criteria: 'Testing blocked waiting for mainframe/legacy system availability; brittle shared staging environments.',
    },
    {
      value: 15,
      level: 3,
      label: 'Undocumented Spaghetti Monolith',
      description: 'Undocumented spaghetti monolith; high coupling; brittle shared databases.',
      criteria: 'Any code change in module A triggers unpredictable regression outages in unrelated module B.',
    },
  ],
};

// =========================================================================
// 2. ENTERPRISE PROJECT MODE: PART 2 OPERATIONAL DELIVERY (PrjDel, O1–O5)
// =========================================================================

export const PROJECT_O1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'O1',
  name: 'Schedule Drift & Critical Path Delay',
  category: 'del',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Schedule Variance & Milestone Slippage',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Milestones On or Ahead of Critical Path',
      description: 'Milestones on or ahead of critical path schedule baseline; zero float degradation.',
      criteria: 'All primary releases delivered within planned window; SPI >= 1.0; buffer intact.',
    },
    {
      value: 8,
      level: 1,
      label: 'Minor Milestone Drift (<10%)',
      description: 'Minor milestone slip (<10%), absorbed by non-critical path buffers with clear recovery.',
      criteria: 'SPI 0.90–0.99; critical path uncompromised; corrective actions scheduled in upcoming sprint.',
    },
    {
      value: 16,
      level: 2,
      label: 'Moderate Critical Path Slip (10–25%)',
      description: 'Moderate critical path drift (10–25%); milestone commitments slipping into subsequent quarters.',
      criteria: 'SPI 0.75–0.89; critical path tasks delayed; non-critical float completely exhausted.',
    },
    {
      value: 25,
      level: 3,
      label: 'Severe Schedule Collapse (>25%)',
      description: 'Severe schedule collapse (>25% slip); critical path blocked indefinitely by unaddressed roadblocks.',
      criteria: 'SPI < 0.75; launch target postponed repeatedly; release dates omitted from executive status reports.',
    },
  ],
};

export const PROJECT_O2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'O2',
  name: 'Budget Burn Velocity vs. Earned Value',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Cost Performance Index (CPI) & Capital Depletion',
  options: [
    {
      value: 0,
      level: 0,
      label: 'CPI >= 1.0 (Value Matches Capital)',
      description: 'CPI >= 1.0; capital burn aligns directly with verified earned business value.',
      criteria: 'Financial expenditure tracks budget curve; zero unbudgeted contractor expansion.',
    },
    {
      value: 7,
      level: 1,
      label: 'CPI 0.90–0.99 (Minor Cost Variance)',
      description: 'CPI 0.90–0.99; slight cost variance within planned contingency threshold.',
      criteria: 'Cost variance accounted for by early hardware purchases or planned overtime.',
    },
    {
      value: 13,
      level: 2,
      label: 'CPI 0.75–0.89 (Burn Outpacing Delivery)',
      description: 'CPI 0.75–0.89; burn rate outpacing milestone delivery; contingency drawn down prematurely.',
      criteria: 'Substantial spending on contractor bench time without corresponding software feature completion.',
    },
    {
      value: 20,
      level: 3,
      label: 'CPI < 0.75 (Runaway Capital Depletion)',
      description: 'CPI < 0.75; runaway burn velocity with minimal delivered software capability.',
      criteria: 'More than 70% of budget exhausted with less than 30% of functional requirements delivered.',
    },
  ],
};

export const PROJECT_O3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'O3',
  name: 'Defect Density & Unplanned Regression',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Software Quality & Unplanned Rework',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Zero Sev-1 Defects (>95% Pass Rate)',
      description: 'Zero critical (Sev-1) defects; automated regression suite pass rate >95%.',
      criteria: 'Rework consumes <10% of total engineering sprint capacity; clean deployment pipelines.',
    },
    {
      value: 7,
      level: 1,
      label: 'Manageable Defect Backlog',
      description: 'Manageable defect backlog; rapid turnaround on Sev-2 defects (<48 hours).',
      criteria: 'Rework consumes 10–20% of capacity; zero architectural showstoppers in staging.',
    },
    {
      value: 14,
      level: 2,
      label: 'Escalating Regression Escapes',
      description: 'Growing defect debt; regression escapes disrupting test environments and slowing testing.',
      criteria: 'Rework consumes 25–40% of sprint capacity; bug count growing faster than feature completion.',
    },
    {
      value: 20,
      level: 3,
      label: 'Defect Explosion / Paralyzed Testing',
      description: 'Defect explosion; Sev-1 blockers paralyzing test cycles; rollback failures in pre-prod.',
      criteria: 'Engineering capacity consumed 100% by emergency hotfixes; releases routinely aborted.',
    },
  ],
};

export const PROJECT_O4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'O4',
  name: 'Team Cognitive Load & Key-Person Risk',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Work-in-Progress & Team Attrition Risk',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Sustainable Pace & Redundancy',
      description: 'Sustainable team pace; cross-trained redundancies across all critical architectural modules.',
      criteria: 'Team turnover <5%; bus factor >3 across all repositories; zero emergency weekend shifts.',
    },
    {
      value: 7,
      level: 1,
      label: 'Controlled Release Overtime',
      description: 'Manageable overtime during release windows; key-person backups identified and shadowing.',
      criteria: 'Occasional heroics during major milestones followed by compensatory time off; low burnout risk.',
    },
    {
      value: 14,
      level: 2,
      label: 'High Strain / Single Points of Failure',
      description: 'High cognitive strain; single point of failure (SPOF) on critical integration modules.',
      criteria: 'Program completely halts if 1 lead engineer is sick; sprint WIP limits routinely exceeded.',
    },
    {
      value: 20,
      level: 3,
      label: 'Severe Burnout & Architect Attrition',
      description: 'Severe team burnout; key architect attrition; knowledge vacuum in core legacy systems.',
      criteria: 'Lead architect and two senior developers resign mid-sprint; team morale in crisis.',
    },
  ],
};

export const PROJECT_O5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'O5',
  name: 'Stakeholder Misalignment & Friction',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Cross-Functional Trust & Escalate Latency',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Unified Alignment & Active Trust',
      description: 'Unified alignment; weekly steering cadence focused on transparent obstacle removal.',
      criteria: 'Business stakeholders, PMO, and engineering leads operate under shared definitions of success.',
    },
    {
      value: 5,
      level: 1,
      label: 'Constructive Tension Resolved Rapidly',
      description: 'Constructive tension resolved through established escalation protocols and transparent demos.',
      criteria: 'Occasional disagreements over milestone prioritization resolved within weekly governance review.',
    },
    {
      value: 10,
      level: 2,
      label: 'Departmental Friction & Resistance',
      description: 'Departmental friction; passive-aggressive resistance from downstream operational units.',
      criteria: 'Operations team refuses to accept software handover; business users complain about lack of input.',
    },
    {
      value: 15,
      level: 3,
      label: 'Toxic Governance Breakdown',
      description: 'Toxic governance breakdown; executive disengagement; active political sabotage.',
      criteria: 'Steering committee turns into blame allocation sessions; business lines build shadow IT alternatives.',
    },
  ],
};

// =========================================================================
// 3. DIGITAL PRODUCT MODE: PART 1 STRATEGIC PRODUCT GOVERNANCE (PrdGov, G1–G5)
// =========================================================================

export const PRODUCT_G1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'G1',
  name: 'Strategic Vision & Executive Alignment',
  category: 'gov',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Outcome Roadmaps & HiPPO Resistance',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Unified Outcome OKRs',
      description: 'Unified outcome OKRs; executive buy-in for discovery pivots.',
      criteria: 'Company North Star Metric connects directly to daily squad sprint deliverables.',
    },
    {
      value: 8,
      level: 1,
      label: 'Clear Strategy with Minor Friction',
      description: 'Clear strategy; quarterly roadmap reviews with minor friction.',
      criteria: 'Roadmap balanced between strategic customer outcomes and stakeholder inputs.',
    },
    {
      value: 16,
      level: 2,
      label: 'Feature-Output Mandates from Sales',
      description: 'Feature-output mandates from executive sales; conflicting priorities.',
      criteria: 'Roadmap is a Gantt chart of bespoke sales promises; discovery deprioritized.',
    },
    {
      value: 25,
      level: 3,
      label: 'HiPPO-Driven Roadmap',
      description: "HiPPO-driven roadmap (Highest Paid Person's Opinion); zero discovery leeway.",
      criteria: '100% of backlog dictated top-down by executive decree; zero user validation.',
    },
  ],
};

export const PRODUCT_G2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'G2',
  name: 'Dynamic Capital & Resource Allocation',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Metered Venture Funding & Agile Capital',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Venture-Style Metered Funding',
      description: 'Venture-style metered funding based on traction milestones.',
      criteria: 'Capital released in tranches upon proving retention and willingness-to-pay.',
    },
    {
      value: 7,
      level: 1,
      label: 'Semi-Annual Outcome Adjustments',
      description: 'Semi-annual outcome-based budget adjustments.',
      criteria: 'Underperforming features descoped; capacity shifted to proven growth vectors.',
    },
    {
      value: 13,
      level: 2,
      label: 'Rigid Annual Capex Budgeting',
      description: 'Rigid annual Capex budgeting; cannot pivot resources to winning bets.',
      criteria: 'Squads locked into fixed annual budgets regardless of customer adoption metrics.',
    },
    {
      value: 20,
      level: 3,
      label: 'Sunk-Cost Fallacy Funding',
      description: 'Sunk-cost fallacy funding; zombie initiatives starve high-growth bets.',
      criteria: 'Failed initiatives receive ongoing budget simply because millions were already invested.',
    },
  ],
};

export const PRODUCT_G3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'G3',
  name: 'Discovery Autonomy & Product Trio Authority',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Empowered Product Teams & Continuous Discovery',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Autonomous Product Trio',
      description: 'Autonomous Product Trio (PM + Design + Tech Lead) with decision authority.',
      criteria: 'Trio interviews >= 1 customer weekly; rapid assumption tests before code commit.',
    },
    {
      value: 7,
      level: 1,
      label: 'Structured Discovery Cadence',
      description: 'Structured discovery cadence; leadership reviews only strategic pivots.',
      criteria: 'Teams test hypotheses within agreed product guardrails with monthly reviews.',
    },
    {
      value: 14,
      level: 2,
      label: 'Trio Acts as Ticket-Takers',
      description: 'Trio acts as ticket-takers; features pre-dictated by stakeholders.',
      criteria: 'Product managers function as backlog administrators rather than strategic leaders.',
    },
    {
      value: 20,
      level: 3,
      label: 'Complete Lack of User Contact',
      description: 'Complete lack of user contact; development without customer validation.',
      criteria: 'Engineers forbidden from contacting end-users; assumptions masquerade as validated facts.',
    },
  ],
};

export const PRODUCT_G4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'G4',
  name: 'Technical Debt & Architectural Capacity',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Engineering Health & Refactoring Allocation',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Dedicated 20%+ Tech Debt Capacity',
      description: 'Dedicated 20%+ engineering capacity reserved for tech debt & reliability.',
      criteria: 'Refactoring tasks tracked in sprint boards; architecture evolves gracefully.',
    },
    {
      value: 7,
      level: 1,
      label: 'Continuous Refactoring Baked In',
      description: 'Continuous refactoring baked into normal sprint cycles.',
      criteria: 'Tech debt treated as first-class backlog items alongside customer features.',
    },
    {
      value: 14,
      level: 2,
      label: 'Tech Debt Continuously Deprioritized',
      description: 'Tech debt acknowledged but continuously deprioritized for sales features.',
      criteria: 'Deployment lead times growing; test coverage declining below acceptable limits.',
    },
    {
      value: 20,
      level: 3,
      label: 'Critical Architectural Bankruptcy',
      description: 'Critical architectural bankruptcy; outages during routine deployments.',
      criteria: 'Core platform unstable; developers spend >50% of time patching legacy vulnerabilities.',
    },
  ],
};

export const PRODUCT_G5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'G5',
  name: 'Regulatory, Privacy & Platform Compliance',
  category: 'gov',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Compliance-as-Code & Privacy-by-Design',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Privacy-by-Design & Automated CI/CD',
      description: 'Privacy-by-design & automated compliance checks in CI/CD.',
      criteria: 'SOC2, GDPR, and data lineage checks enforced automatically on pull requests.',
    },
    {
      value: 5,
      level: 1,
      label: 'Standard Compliance Gate Pre-Release',
      description: 'Standard legal/compliance gate prior to major releases.',
      criteria: 'Privacy reviews completed within 5 business days with clear mitigation guidelines.',
    },
    {
      value: 10,
      level: 2,
      label: 'Manual Compliance Bottlenecks',
      description: 'Manual compliance bottlenecks; fear-driven security delays.',
      criteria: 'Releases held up by opaque security committees with shifting compliance goalposts.',
    },
    {
      value: 15,
      level: 3,
      label: 'Severe Compliance Blindspots',
      description: 'Severe compliance blindspots; risk of legal/regulatory halt.',
      criteria: 'Customer PII unencrypted in test environments; zero regulatory audit readiness.',
    },
  ],
};

// =========================================================================
// 4. DIGITAL PRODUCT MODE: PART 2 OPERATIONAL TRACTION & FLOW (PrdDel, P1–P5)
// =========================================================================

export const PRODUCT_P1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'P1',
  name: 'Cohort Retention & Churn Dynamics',
  category: 'del',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Cohort Retention Curves & Logo Churn',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Flattening / Smiling Retention Curve',
      description: 'Flattening/smiling retention curve; net negative revenue churn.',
      criteria: 'Cohort retention stabilizes parallel to x-axis at >40% by month 3; net revenue retention >110%.',
    },
    {
      value: 8,
      level: 1,
      label: 'Stable Retention Matching Baseline',
      description: 'Stable retention matching industry baseline; manageable churn.',
      criteria: 'Monthly logo churn <2.5%; customer renewals predictable with positive expansion balance.',
    },
    {
      value: 16,
      level: 2,
      label: 'Downward Sloping Retention',
      description: 'Downward retention slope; leaky-bucket growth masked by marketing.',
      criteria: 'Retention curve trends continuously toward zero; monthly logo churn 3–5%.',
    },
    {
      value: 25,
      level: 3,
      label: 'Catastrophic Churn (>5% Monthly)',
      description: 'Catastrophic churn (>5% monthly logo churn); users abandon after onboarding.',
      criteria: 'Over 80% of newly acquired cohorts abandon the product before completing month 1.',
    },
  ],
};

export const PRODUCT_P2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'P2',
  name: 'Cycle Time from Discovery to Value Release',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Continuous CI/CD Delivery & Release Frequency',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Continuous Deployment (< 2 Weeks)',
      description: 'Continuous deployment; idea-to-customer feedback in < 2 weeks.',
      criteria: 'DORA lead time for changes < 1 day; deployment frequency multiple times per day.',
    },
    {
      value: 7,
      level: 1,
      label: 'Bi-Weekly Releases with Telemetry',
      description: 'Bi-weekly releases with quantitative telemetry feedback.',
      criteria: 'Lead time for changes 1–2 weeks; automated test suites and canary deployments active.',
    },
    {
      value: 13,
      level: 2,
      label: '2-3 Month Release Cycles',
      description: '2-3 month release cycles; batch deployments; slow feedback loops.',
      criteria: 'Lead time for changes 1–3 months; deployments bundled into large quarterly trains.',
    },
    {
      value: 20,
      level: 3,
      label: 'Feature Factory Stalemate (>6 Mos)',
      description: 'Feature factory stalemate; releases take >6 months with zero feedback.',
      criteria: 'Deployments require change advisory board approvals, freezes, and multi-week rollbacks.',
    },
  ],
};

export const PRODUCT_P3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P3',
  name: 'Unit Economics & Capital Efficiency (LTV/CAC)',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'LTV/CAC Ratio & Capital Payback Horizon',
  options: [
    {
      value: 0,
      level: 0,
      label: 'LTV/CAC > 3.5 (Payback < 12 Mos)',
      description: 'LTV/CAC > 3.5; payback period < 12 months.',
      criteria: 'Gross software margin >=80%; expansion revenue offsets all customer churn.',
    },
    {
      value: 7,
      level: 1,
      label: 'LTV/CAC ~ 2.5–3.0 (Sustainable)',
      description: 'LTV/CAC ~ 2.5–3.0; sustainable unit economics.',
      criteria: 'Payback period 12–18 months; software gross margin 70–79%.',
    },
    {
      value: 14,
      level: 2,
      label: 'LTV/CAC < 1.5 (Margin Degradation)',
      description: 'LTV/CAC < 1.5; acquisition costs eating operational margin.',
      criteria: 'Payback period >24 months; increasing churn eroding customer lifetime value.',
    },
    {
      value: 20,
      level: 3,
      label: 'Negative Gross Margins',
      description: 'Negative gross margins; product loses money on every incremental user.',
      criteria: 'Cloud hosting and customer support costs exceed subscription revenue per account.',
    },
  ],
};

export const PRODUCT_P4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P4',
  name: 'Product Telemetry & Quantitative Observability',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Real-Time Telemetry & Behavioral Analytics',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Complete Event Telemetry (Revenue-Tied)',
      description: 'Complete event telemetry (Mixpanel/PostHog/Datadog) tied to business metrics.',
      criteria: 'Real-time cohort retention dashboards, conversion funnels, and error telemetry active.',
    },
    {
      value: 7,
      level: 1,
      label: 'Standard Funnel Analytics',
      description: 'Standard analytics on core funnels; qualitative interviews regular.',
      criteria: 'Core onboarding and activation events tracked with monthly behavioral reviews.',
    },
    {
      value: 14,
      level: 2,
      label: 'Gaps in Funnel Tracking',
      description: 'Gaps in funnel tracking; decisions based on anecdotal feedback.',
      criteria: 'Product team cannot answer core DAU/MAU ratios or exact drop-off steps in onboarding.',
    },
    {
      value: 20,
      level: 3,
      label: 'Blind Cockpit (Zero Telemetry)',
      description: 'Blind cockpit; no telemetry on user behavior; crashes unmonitored.',
      criteria: 'Zero product analytics installed; team relies on user support tickets to discover outages.',
    },
  ],
};

export const PRODUCT_P5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'P5',
  name: 'Team Flow & Cognitive Context Switching',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Stream-Aligned Architecture & Squad Focus',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Deep Work Focus (1 Initiative)',
      description: 'Deep work focus; single product initiative per engineer.',
      criteria: 'Lead time from commit to prod < 2 hours; independent squad deployment without coordination.',
    },
    {
      value: 5,
      level: 1,
      label: 'Manageable Multitasking (Max 2)',
      description: 'Manageable multitasking (max 2 parallel initiatives).',
      criteria: 'Cross-team blockers resolved within 2 business days; clear team API ownership contracts.',
    },
    {
      value: 10,
      level: 2,
      label: 'Chronic Context Switching',
      description: 'Chronic context switching; teams split across multiple clients/projects.',
      criteria: 'Cross-team dependency blockers logged in >40% of sprint tasks; release coordination meetings.',
    },
    {
      value: 15,
      level: 3,
      label: 'Severe Burnout & Delivery Paralysis',
      description: 'Severe burnout; key engineer departures; delivery paralysis.',
      criteria: 'Developers work on 4+ unrelated codebases weekly; squad velocity drops to near zero.',
    },
  ],
};

// =========================================================================
// 5. HELPER: DYNAMIC QUESTIONNAIRE RETRIEVAL
// =========================================================================

export function getDimensionsForEvaluation(
  mode: GovernanceMode,
  phaseId: string,
  category: 'gov' | 'del'
): DimensionDef[] {
  if (mode === 'project') {
    if (category === 'gov') {
      return [PROJECT_D1, PROJECT_D2, PROJECT_D3, PROJECT_D4, PROJECT_D5];
    }
    return [PROJECT_O1, PROJECT_O2, PROJECT_O3, PROJECT_O4, PROJECT_O5];
  }

  // Product Mode
  if (category === 'gov') {
    return [PRODUCT_G1, PRODUCT_G2, PRODUCT_G3, PRODUCT_G4, PRODUCT_G5];
  }
  return [PRODUCT_P1, PRODUCT_P2, PRODUCT_P3, PRODUCT_P4, PRODUCT_P5];
}

// =========================================================================
// 6. SCORING & EVALUATION DATA MODELS
// =========================================================================

export interface ProjectScores {
  d1: 0 | 8 | 16 | 25;
  d2: 0 | 7 | 13 | 20;
  d3: 0 | 7 | 14 | 20;
  d4: 0 | 7 | 14 | 20;
  d5: 0 | 5 | 10 | 15;
  o1: 0 | 8 | 16 | 25;
  o2: 0 | 7 | 13 | 20;
  o3: 0 | 7 | 14 | 20;
  o4: 0 | 7 | 14 | 20;
  o5: 0 | 5 | 10 | 15;
}

export interface ProductScores {
  g1: 0 | 8 | 16 | 25;
  g2: 0 | 7 | 13 | 20;
  g3: 0 | 7 | 14 | 20;
  g4: 0 | 7 | 14 | 20;
  g5: 0 | 5 | 10 | 15;
  p1: 0 | 8 | 16 | 25;
  p2: 0 | 7 | 13 | 20;
  p3: 0 | 7 | 14 | 20;
  p4: 0 | 7 | 14 | 20;
  p5: 0 | 5 | 10 | 15;
}

export interface QuadrantDetails {
  id: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  name: string;
  badgeClass: string;
  hexColor: string;
  themeColor: string;
  urgency: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'STABLE';
  description: string;
  clinicalAction: string;
}

export interface DimensionScoreItem {
  code: string;
  name: string;
  category: 'gov' | 'del';
  value: number;
  max: number;
  normPercent: number;
}

export interface DualModeEvaluation {
  mode: GovernanceMode;
  phase: string;
  phaseName: string;
  govAxisName: string;
  delAxisName: string;
  rawGov: number;
  govPenalty: number;
  totalGov: number;
  rawDel: number;
  delPenalty: number;
  totalDel: number;
  quadrant: QuadrantDetails;
  penaltyActive: boolean;
  penaltyMessage: string | null;
  bufferZone: {
    active: boolean;
    explanation: string;
  };
  dimensionBreakdown: DimensionScoreItem[];
  immediate72HourReset: {
    title: string;
    action: string;
    deliverable: string;
  };
}

export function getDefaultProjectScores(): ProjectScores {
  return {
    d1: 8,
    d2: 7,
    d3: 7,
    d4: 7,
    d5: 5,
    o1: 8,
    o2: 7,
    o3: 7,
    o4: 7,
    o5: 5,
  };
}

export function getDefaultProductScores(): ProductScores {
  return {
    g1: 8,
    g2: 7,
    g3: 7,
    g4: 7,
    g5: 5,
    p1: 8,
    p2: 7,
    p3: 7,
    p4: 7,
    p5: 5,
  };
}

// =========================================================================
// 7. DETERMINISTIC CALCULATION ENGINE
// =========================================================================

export function calculateDualModeDGRF(
  mode: GovernanceMode,
  phaseId: string,
  projectScores: ProjectScores,
  productScores: ProductScores
): DualModeEvaluation {
  if (mode === 'project') {
    const rawGov =
      projectScores.d1 +
      projectScores.d2 +
      projectScores.d3 +
      projectScores.d4 +
      projectScores.d5;

    // Project Penalty Engine:
    // If (D1 === 25 && D2 >= 13) { PrjGov = Math.min(100, rawPrjGov + 10); }
    const penaltyActive = projectScores.d1 === 25 && projectScores.d2 >= 13;
    const govPenalty = penaltyActive ? 10 : 0;
    const totalGov = Math.min(100, rawGov + govPenalty);

    const rawDel =
      projectScores.o1 +
      projectScores.o2 +
      projectScores.o3 +
      projectScores.o4 +
      projectScores.o5;
    const delPenalty = 0;
    const totalDel = Math.min(100, rawDel);

    // Quadrant logic
    let qId: 'Q1' | 'Q2' | 'Q3' | 'Q4' = 'Q3';
    if (totalGov > 50 && totalDel > 50) {
      qId = 'Q1';
    } else if (totalGov > 50 && totalDel <= 50) {
      qId = 'Q2';
    } else if (totalGov <= 50 && totalDel <= 50) {
      qId = 'Q3';
    } else {
      qId = 'Q4';
    }

    const quadrantMap: Record<'Q1' | 'Q2' | 'Q3' | 'Q4', QuadrantDetails> = {
      Q1: {
        id: 'Q1',
        name: 'Systemic Fragility',
        badgeClass: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
        hexColor: '#EF4444',
        themeColor: '#ef4444',
        urgency: 'CRITICAL',
        description: 'Multi-Vector Collapse: Paralyzed governance combined with runaway schedule, budget depletion, and regression defects.',
        clinicalAction: '72-Hour Capital Freeze & Immediate Steering Committee Restructuring.',
      },
      Q2: {
        id: 'Q2',
        name: 'Fragile Governance',
        badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        hexColor: '#F59E0B',
        themeColor: '#f59e0b',
        urgency: 'HIGH',
        description: 'Decoupled Governance Vulnerability: Heroic delivery team temporarily compensating for toxic procurement or absentee sponsorship.',
        clinicalAction: 'Lock Scope Intake & Re-anchor Single Accountable Executive Sponsor.',
      },
      Q3: {
        id: 'Q3',
        name: 'Resilient Equilibrium',
        badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        hexColor: '#10B981',
        themeColor: '#10b981',
        urgency: 'STABLE',
        description: 'Target Enterprise Operating Model: Single empowered mandate, outcome-aligned contract, and predictable delivery velocity.',
        clinicalAction: 'Defend Team Autonomy & Maintain Zero-Sum Scope Control.',
      },
      Q4: {
        id: 'Q4',
        name: 'Execution Constraint',
        badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
        hexColor: '#0EA5E9',
        themeColor: '#0ea5e9',
        urgency: 'MODERATE',
        description: 'Operational Friction: Robust governance and executive mandate, but execution choked by technical debt or legacy coupling.',
        clinicalAction: 'Slash Work-in-Progress (WIP) by 40% & Automate CI/CD Regression Tooling.',
      },
    };

    const phaseObj = PROJECT_PHASES.find((p) => p.id === phaseId) || PROJECT_PHASES[2];

    const bufferActive =
      (totalGov >= 40 && totalGov <= 60) || (totalDel >= 40 && totalDel <= 60);

    const dimensionBreakdown: DimensionScoreItem[] = [
      { code: 'D1', name: 'Authority', category: 'gov', value: projectScores.d1, max: 25, normPercent: (projectScores.d1 / 25) * 100 },
      { code: 'D2', name: 'Procurement', category: 'gov', value: projectScores.d2, max: 20, normPercent: (projectScores.d2 / 20) * 100 },
      { code: 'D3', name: 'Scope Control', category: 'gov', value: projectScores.d3, max: 20, normPercent: (projectScores.d3 / 20) * 100 },
      { code: 'D4', name: 'Contingency', category: 'gov', value: projectScores.d4, max: 20, normPercent: (projectScores.d4 / 20) * 100 },
      { code: 'D5', name: 'Architecture', category: 'gov', value: projectScores.d5, max: 15, normPercent: (projectScores.d5 / 15) * 100 },
      { code: 'O1', name: 'Schedule Drift', category: 'del', value: projectScores.o1, max: 25, normPercent: (projectScores.o1 / 25) * 100 },
      { code: 'O2', name: 'Burn Velocity', category: 'del', value: projectScores.o2, max: 20, normPercent: (projectScores.o2 / 20) * 100 },
      { code: 'O3', name: 'Defect Churn', category: 'del', value: projectScores.o3, max: 20, normPercent: (projectScores.o3 / 20) * 100 },
      { code: 'O4', name: 'Cognitive Load', category: 'del', value: projectScores.o4, max: 20, normPercent: (projectScores.o4 / 20) * 100 },
      { code: 'O5', name: 'Friction', category: 'del', value: projectScores.o5, max: 15, normPercent: (projectScores.o5 / 15) * 100 },
    ];

    return {
      mode: 'project',
      phase: phaseObj.id,
      phaseName: phaseObj.name,
      govAxisName: 'Structural Governance (PrjGov)',
      delAxisName: 'Operational Delivery (PrjDel)',
      rawGov,
      govPenalty,
      totalGov,
      rawDel,
      delPenalty,
      totalDel,
      quadrant: quadrantMap[qId],
      penaltyActive,
      penaltyMessage: penaltyActive
        ? 'D1=25 (Absentee Mandate) combined with D2>=13 (Adversarial Procurement) activates the +10 Nonlinear Interaction Penalty on PrjGov.'
        : null,
      bufferZone: {
        active: bufferActive,
        explanation: bufferActive
          ? 'Score falls within the metastable [40, 60] buffer zone. Comprehensive qualitative gate audit recommended.'
          : 'Scores reside outside the transitional buffer zone corridor.',
      },
      dimensionBreakdown,
      immediate72HourReset: {
        title: 'Project Governance 72-Hour Reset Directive',
        action:
          qId === 'Q1'
            ? 'Issue immediate 72-Hour Capital Freeze & dissolve multi-stakeholder consensus committee.'
            : qId === 'Q2'
            ? 'Lock scope intake; establish formal zero-sum CCB with unilateral sponsor sign-off.'
            : qId === 'Q4'
            ? 'Slash Work-In-Progress by 40%; suspend non-critical status meetings to automate test CI/CD.'
            : 'Protect team charter and lock in long-term key architecture retention packages.',
        deliverable:
          qId === 'Q1'
            ? 'Single turnaround officer charter with exclusive budget veto authority.'
            : qId === 'Q2'
            ? 'Backlog intake freeze memorandum signed by C-level sponsor.'
            : qId === 'Q4'
            ? 'Automated test regression pipeline audit & senior technical lead onboarding plan.'
            : 'Executive status brief confirming predictable delivery milestones.',
      },
    };
  }

  // =========================================================================
  // PRODUCT MODE EVALUATION
  // =========================================================================
  const rawGov =
    productScores.g1 +
    productScores.g2 +
    productScores.g3 +
    productScores.g4 +
    productScores.g5;
  const govPenalty = 0;
  const totalGov = Math.min(100, rawGov);

  const rawDel =
    productScores.p1 +
    productScores.p2 +
    productScores.p3 +
    productScores.p4 +
    productScores.p5;

  const phaseObj = PRODUCT_PHASES.find((p) => p.id === phaseId) || PRODUCT_PHASES[1];

  // Product Penalty Engine:
  // If (P1 === 25 && P4 >= 14) { PrdDel = Math.min(100, rawPrdDel + 12); } // Blind Leaky Bucket Penalty
  const penaltyActive = productScores.p1 === 25 && productScores.p4 >= 14;
  const delPenalty = penaltyActive ? 12 : 0;
  const totalDel = Math.min(100, rawDel + delPenalty);
  const penaltyMessage = penaltyActive
    ? 'P1=25 (Catastrophic Churn) combined with P4>=14 (Blind Telemetry) triggers the +12 Blind Leaky Bucket Penalty on PrdDel.'
    : null;

  // Quadrant logic
  let qId: 'Q1' | 'Q2' | 'Q3' | 'Q4' = 'Q3';
  if (totalGov > 50 && totalDel > 50) {
    qId = 'Q1';
  } else if (totalGov > 50 && totalDel <= 50) {
    qId = 'Q2';
  } else if (totalGov <= 50 && totalDel <= 50) {
    qId = 'Q3';
  } else {
    qId = 'Q4';
  }

  const quadrantMap: Record<'Q1' | 'Q2' | 'Q3' | 'Q4', QuadrantDetails> = {
    Q1: {
      id: 'Q1',
      name: 'Death Spiral',
      badgeClass: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
      hexColor: '#EF4444',
      themeColor: '#ef4444',
      urgency: 'CRITICAL',
      description: 'Terminal Irrelevance: Executive HiPPO-driven feature factory combined with catastrophic cohort churn and blind telemetry.',
      clinicalAction: 'Immediate Feature Freeze & Strategic Pivot / Sunset Audit.',
    },
    Q2: {
      id: 'Q2',
      name: 'Zombie Product',
      badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      hexColor: '#F59E0B',
      themeColor: '#f59e0b',
      urgency: 'HIGH',
      description: 'Feature Factory Trap: High delivery velocity and code output, but zero customer discovery; features go completely unused.',
      clinicalAction: 'Abolish Output Roadmaps & Mandate Weekly Continuous Customer Discovery.',
    },
    Q3: {
      id: 'Q3',
      name: 'Product-Led Engine',
      badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      hexColor: '#10B981',
      themeColor: '#10b981',
      urgency: 'STABLE',
      description: 'Scalable Discovery Engine: Autonomous Product Trios, flattening retention curves, deep quantitative telemetry, and healthy unit economics.',
      clinicalAction: 'Scale Footprint & Insulate Trios from Executive Bureaucracy.',
    },
    Q4: {
      id: 'Q4',
      name: 'Platform Bottleneck',
      badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      hexColor: '#0EA5E9',
      themeColor: '#0ea5e9',
      urgency: 'MODERATE',
      description: 'Technical Debt Obstacle: Strong user empathy and problem validation, but flow choked by legacy architecture, compliance, or release bureaucracy.',
      clinicalAction: 'Dedicate 40% Capacity to Architectural Refactoring & CI/CD Automation.',
    },
  };

  const bufferActive =
    (totalGov >= 40 && totalGov <= 60) || (totalDel >= 40 && totalDel <= 60);

  const dimensionBreakdown: DimensionScoreItem[] = [
    { code: 'G1', name: 'Vision', category: 'gov', value: productScores.g1, max: 25, normPercent: (productScores.g1 / 25) * 100 },
    { code: 'G2', name: 'Capital', category: 'gov', value: productScores.g2, max: 20, normPercent: (productScores.g2 / 20) * 100 },
    { code: 'G3', name: 'Autonomy', category: 'gov', value: productScores.g3, max: 20, normPercent: (productScores.g3 / 20) * 100 },
    { code: 'G4', name: 'Tech Debt', category: 'gov', value: productScores.g4, max: 20, normPercent: (productScores.g4 / 20) * 100 },
    { code: 'G5', name: 'Compliance', category: 'gov', value: productScores.g5, max: 15, normPercent: (productScores.g5 / 15) * 100 },
    { code: 'P1', name: 'Retention', category: 'del', value: productScores.p1, max: 25, normPercent: (productScores.p1 / 25) * 100 },
    { code: 'P2', name: 'Cycle Time', category: 'del', value: productScores.p2, max: 20, normPercent: (productScores.p2 / 20) * 100 },
    { code: 'P3', name: 'LTV/CAC', category: 'del', value: productScores.p3, max: 20, normPercent: (productScores.p3 / 20) * 100 },
    { code: 'P4', name: 'Telemetry', category: 'del', value: productScores.p4, max: 20, normPercent: (productScores.p4 / 20) * 100 },
    { code: 'P5', name: 'Flow', category: 'del', value: productScores.p5, max: 15, normPercent: (productScores.p5 / 15) * 100 },
  ];

  return {
    mode: 'product',
    phase: phaseObj.id,
    phaseName: phaseObj.name,
    govAxisName: 'Strategic Product Governance (PrdGov)',
    delAxisName: 'Operational Traction & Flow (PrdDel)',
    rawGov,
    govPenalty,
    totalGov,
    rawDel,
    delPenalty,
    totalDel,
    quadrant: quadrantMap[qId],
    penaltyActive,
    penaltyMessage,
    bufferZone: {
      active: bufferActive,
      explanation: bufferActive
        ? 'Product score resides within the metastable [40, 60] transition zone. Cohort audit required.'
        : 'Scores reside outside the transitional buffer zone corridor.',
    },
    dimensionBreakdown,
    immediate72HourReset: {
      title: 'Digital Product 72-Hour Turnaround Directive',
      action:
        qId === 'Q1'
          ? 'Cease all paid marketing and new feature delivery; interview 10 churning accounts within 72 hours.'
          : qId === 'Q2'
          ? 'Abolish the output feature roadmap; transition PMs from backlog grooming to user problem discovery.'
          : qId === 'Q4'
          ? 'Allocate 40% of upcoming sprint capacity to platform refactoring and deployment automation.'
          : 'Protect empowered Product Trios from executive reorganizations and bespoke sales feature traps.',
      deliverable:
        qId === 'Q1'
          ? 'Churn pathology report and decision memorandum on strategic pivot vs graceful sunset.'
          : qId === 'Q2'
          ? 'Opportunity Solution Tree (OST) and weekly customer interview schedule.'
          : qId === 'Q4'
          ? 'Platform debt refactoring roadmap and automated CI/CD canary deployment plan.'
          : 'Product North Star scorecard tracking net negative revenue churn.',
    },
  };
}
