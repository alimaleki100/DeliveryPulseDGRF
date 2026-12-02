/**
 * DeliveryPulse — DGRF Dual-Mode Diagnostic Engine (Project & Product)
 *
 * Canonical Locked Rubric & Nonlinear Penalty Formulas:
 * - Mode 1: Project Health Assessment (DGRF-Project)
 *   - Part 1: Structural Governance (PrjGov, D1–D5, 0–100 pts)
 *   - Part 2: Operational Delivery (PrjDel, O1–O5, 0–100 pts)
 *     - Phase 1: Pre-Flight Scoping (PrjPreFlight)
 *     - Phase 2: In-Flight / Live Delivery (PrjLive)
 * - Mode 2: Product Health Assessment (DGRF-Product / PrdModule)
 *   - Part 1: Strategic Product Governance (PrdGov, G1–G5, 0–100 pts)
 *   - Part 2: Operational Traction & Flow (PrdDel, P1–P5, 0–100 pts)
 *     - Phase 1: Discovery & 0-to-1 Validation
 *     - Phase 2: Product-Market Fit (PMF) & Retention
 *     - Phase 3: Scale & Expansion
 *
 * LOCKED NONLINEAR PENALTY FORMULAS:
 * 1. Project Mode: if (D1 === 25 && D2 >= 13) PrjGov = Math.min(100, rawPrjGov + 10)
 * 2. Product — Discovery Phase: if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)
 * 3. Product — PMF Phase: if (P1 === 25 && P2 >= 13) PrdDel = Math.min(100, rawPrdDel + 12)
 * 4. Product — Scale Phase: if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)
 *
 * Author: Ali Maleki (MBA, PMP)
 */

export type GovernanceMode = 'project' | 'product';

export type ProjectPhase = 'preflight' | 'live';

export type ProductPhase = 'discovery' | 'pmf' | 'scale';

export interface PhaseDefinition {
  id: string;
  name: string;
  subtitle: string;
  focus: string;
}

export const PROJECT_PHASES: PhaseDefinition[] = [
  {
    id: 'preflight',
    name: 'Phase 1: Pre-Flight Scoping (PrjPreFlight)',
    subtitle: 'Phase 1',
    focus: 'Readiness & realism before capital commit: schedule, estimation, test readiness, team allocation, and ops alignment.',
  },
  {
    id: 'live',
    name: 'Phase 2: In-Flight / Live Delivery (PrjLive)',
    subtitle: 'Phase 2',
    focus: 'Observed execution telemetry: schedule drift, burn velocity, defect density, cognitive load, and stakeholder friction.',
  },
];

export const PRODUCT_PHASES: PhaseDefinition[] = [
  {
    id: 'discovery',
    name: 'Phase 1: Discovery & 0-to-1 Validation',
    subtitle: 'Phase 1',
    focus: 'Customer discovery velocity, experiment cycle latency, problem-solution fit signal, prototype fidelity, and team alignment.',
  },
  {
    id: 'pmf',
    name: 'Phase 2: Product-Market Fit (PMF) & Retention',
    subtitle: 'Phase 2',
    focus: 'Cohort retention & churn, core funnel activation, value stickiness, feature concentration, and organic referral.',
  },
  {
    id: 'scale',
    name: 'Phase 3: Scale & Expansion',
    subtitle: 'Phase 3',
    focus: 'Unit economics (LTV/CAC), discovery-to-release cycle time, telemetry observability, platform scalability, and team flow.',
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
// 1. PROJECT MODE: PART 1 STRUCTURAL GOVERNANCE (PrjGov, D1–D5)
// Applies to both Pre-Flight Scoping and In-Flight / Live Delivery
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
      description: 'Single empowered sponsor with full budget and scope authority.',
      criteria: 'One named executive owns P&L and scope trade-offs; zero committee bottlenecks.',
    },
    {
      value: 8,
      level: 1,
      label: 'Clear Sponsor with Friction Cadence',
      description: 'Clear sponsor, but cross-functional escalation is slow.',
      criteria: 'Sponsor exists, but cross-departmental dependencies take >2 weeks to resolve.',
    },
    {
      value: 16,
      level: 2,
      label: 'Steering Committee with Diffuse Authority',
      description: 'Steering committee with diffuse accountability and delayed decisions.',
      criteria: 'Decisions require multi-party consensus; no single person can kill or de-scope features.',
    },
    {
      value: 25,
      level: 3,
      label: 'Absent / Paralyzed Sponsor',
      description: 'Unassigned sponsor or political deadlock; no final tie-breaker.',
      criteria: 'Sponsor has changed repeatedly or is disengaged; critical blockers sit unresolved for >30 days.',
    },
  ],
};

export const PROJECT_D2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'D2',
  name: 'Delivery Commitment & Vendor / Internal SLA',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Vendor & Internal Delivery Commitment',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Binding Outcome SLA / Dedicated Capacity',
      description: 'Outcome-aligned vendor contract OR ring-fenced internal capacity with binding delivery SLAs.',
      criteria: 'Vendor payments tied to verified milestones, or internal teams formally committed with protected capacity and clear acceptance gates.',
    },
    {
      value: 7,
      level: 1,
      label: 'Capped T&M / Planned Sprint Commitments',
      description: 'Capped T&M with milestone sign-offs OR formal internal resource allocation with standard escalation SLAs.',
      criteria: 'Vendor burn is capped by gate reviews, or internal dependencies are backed by approved sprint commitments.',
    },
    {
      value: 13,
      level: 2,
      label: 'Uncapped T&M / "Best-Effort" Internal Support',
      description: 'Vague SOW with uncapped T&M OR informal internal "best-effort" support with no SLA.',
      criteria: 'Vendor bills hours without deliverable accountability, or internal teams help "when they have spare time" with zero binding dates.',
    },
    {
      value: 20,
      level: 3,
      label: 'Misaligned Vendor / Uncommitted Internal Teams',
      description: 'Adversarial vendor lock-in OR critical internal teams completely unallocated and unaccountable for delays.',
      criteria: 'Vendor profits from delays, or internal bottleneck teams treat the project as lowest priority with zero consequence for missed dates.',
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
      label: 'Hardened Baseline & Formal CCB',
      description: 'Ring-fenced MVP baseline with strict Change Control Board.',
      criteria: 'Every scope addition requires explicit budget, timeline, or trade-off approval.',
    },
    {
      value: 7,
      level: 1,
      label: 'Managed Backlog with Minor Creep',
      description: 'Managed backlog with minor informal additions.',
      criteria: 'Minor enhancements absorbed within sprint buffer without moving critical path dates.',
    },
    {
      value: 14,
      level: 2,
      label: 'Informal Scope Creep',
      description: 'Frequent unpriced scope additions via direct stakeholder pings.',
      criteria: 'Engineers build unvetted requests from side channels; baseline is outdated.',
    },
    {
      value: 20,
      level: 3,
      label: 'Uncontrolled Feature Sprawl',
      description: 'Unbounded scope expansion; "everything is P1" mandate.',
      criteria: 'Original business case abandoned; requirements change weekly without baseline resets.',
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
      label: 'Ring-Fenced Risk Reserve (15–20%)',
      description: 'Dedicated risk reserve (15–20%) governed by explicit release triggers.',
      criteria: 'Separate management and contingency reserves backed by quantified risk register.',
    },
    {
      value: 7,
      level: 1,
      label: 'Modest Reserve (10–14%)',
      description: 'Modest buffer (10–14%) for known technical unknowns.',
      criteria: 'Standard 10% buffer included in budget, though release rules are informal.',
    },
    {
      value: 14,
      level: 2,
      label: 'Depleted Reserve (<5%)',
      description: 'Minimal reserve (<5%) already consumed early in lifecycle.',
      criteria: 'Contingency exhausted before build completion; any new risk causes budget overrun.',
    },
    {
      value: 20,
      level: 3,
      label: 'Zero Buffer / Optimistic Budgeting',
      description: 'Zero contingency; budget assumes 100% best-case execution.',
      criteria: 'Estimates padded downward to win approval; zero financial cushion for integration delays.',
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
      label: 'Decoupled Modern Architecture',
      description: 'Decoupled interfaces with sandboxed integration testing.',
      criteria: 'Clean APIs, automated CI/CD pipelines, and isolated test environments available from Day 1.',
    },
    {
      value: 5,
      level: 1,
      label: 'Known Monolith with Clear APIs',
      description: 'Known legacy touchpoints with documented integration contracts.',
      criteria: 'Legacy dependencies mapped early with dedicated middleware/adapter team support.',
    },
    {
      value: 10,
      level: 2,
      label: 'Undocumented Legacy Dependencies',
      description: 'Heavy coupling to brittle legacy systems with undocumented schemas.',
      criteria: 'Upstream data models undocumented; integration requires reverse-engineering live systems.',
    },
    {
      value: 15,
      level: 3,
      label: 'Spaghetti Monolith / Custom Fork',
      description: 'Deep core-system customization with fragile point-to-point hacks.',
      criteria: 'High-risk core ERP/database modifications; single deployment breaks multiple downstream apps.',
    },
  ],
};

// =========================================================================
// 2A. PROJECT MODE: PART 2 PRE-FLIGHT SCOPING (PrjPreFlight, O1–O5)
// Readiness & Realism Before Capital Commit
// =========================================================================

export const PROJECT_PREFLIGHT_O1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'O1',
  name: 'Schedule Realism & Critical Path Feasibility',
  category: 'del',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Bottom-Up Feasibility & Critical Path Realism',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Bottom-Up Validated Schedule',
      description: 'Engineering-led bottom-up estimates with validated critical path.',
      criteria: 'Task durations validated by delivery leads with explicit dependency buffers.',
    },
    {
      value: 8,
      level: 1,
      label: 'Slight Compression (<10%)',
      description: 'Achievable target date with minor parallel-track assumptions.',
      criteria: 'Timeline tight but feasible if key external dependencies deliver on schedule.',
    },
    {
      value: 16,
      level: 2,
      label: 'Top-Down Arbitrary Deadline',
      description: 'Management-imposed date disconnected from WBS effort.',
      criteria: 'Go-live date announced publicly before technical architecture or effort sizing completed.',
    },
    {
      value: 25,
      level: 3,
      label: 'Fantasy / Hard-Coded Mandate',
      description: 'Physically impossible timeline ignoring mandatory regulatory/vendor lead times.',
      criteria: 'Required vendor/security approvals exceed total project calendar duration.',
    },
  ],
};

export const PROJECT_PREFLIGHT_O2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'O2',
  name: 'Budget & Resource Estimation Integrity',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Total Cost of Ownership & Migration Sizing',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Fully Costed TCO & Licensing',
      description: 'Complete CapEx/OpEx model including environments, licenses, and hypercare.',
      criteria: 'All third-party licensing, cloud infra, and post-launch support costs funded upfront.',
    },
    {
      value: 7,
      level: 1,
      label: 'Core Build Costed; Minor Gaps',
      description: 'Core build funded; minor operational/training costs still being finalized.',
      criteria: '90%+ of delivery cost locked; minor change-management budget pending sign-off.',
    },
    {
      value: 13,
      level: 2,
      label: 'Under-Scoped Integration / Data Migration',
      description: 'Data cleansing and legacy migration effort severely underestimated.',
      criteria: 'Budget covers software licenses but ignores complex historical data migration.',
    },
    {
      value: 20,
      level: 3,
      label: 'Order-of-Magnitude Guesswork',
      description: 'Rough ballpark figure locked as fixed budget without discovery.',
      criteria: 'No bottom-up resource plan; funding will run out before UAT begins.',
    },
  ],
};

export const PROJECT_PREFLIGHT_O3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'O3',
  name: 'Quality & Test Environment Readiness',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Staging Environments & Test Data Readiness',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Dedicated Staging & Test Data Ready',
      description: 'Isolated QA/UAT environments and anonymized test data provisioned.',
      criteria: 'Automated test harness and representative production-like datasets ready before Sprint 1.',
    },
    {
      value: 7,
      level: 1,
      label: 'Environment Provisioning Scheduled',
      description: 'Environments scoped and scheduled prior to integration phase.',
      criteria: 'Cloud/sandbox environments ordered with clear SLA before build completes.',
    },
    {
      value: 14,
      level: 2,
      label: 'Shared / Contended Test Environments',
      description: 'Multiple projects sharing single unstable QA environment.',
      criteria: 'No dedicated UAT sandbox; testing blocked by other teams\' releases.',
    },
    {
      value: 20,
      level: 3,
      label: 'No Non-Prod Environment',
      description: 'Zero staging environment; testing planned directly in production.',
      criteria: 'Third-party vendor APIs lack sandbox access; high risk of corrupted live data.',
    },
  ],
};

export const PROJECT_PREFLIGHT_O4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'O4',
  name: 'Team Allocation & Skill Readiness',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Dedicated Squad Staffing & Stack Expertise',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Dedicated Cross-Functional Squad',
      description: 'Dedicated, onboarded team with proven domain and stack experience.',
      criteria: 'Key architects, engineers, and BAs 100% allocated with zero split-project duties.',
    },
    {
      value: 7,
      level: 1,
      label: 'Core Leads Onboarded; Hiring Minor Roles',
      description: 'Tech leads in place; 1–2 standard roles in final onboarding.',
      criteria: 'Critical path skills secured; minor capacity ramp-up planned in first 2 weeks.',
    },
    {
      value: 14,
      level: 2,
      label: 'Fractional / Matrixed Allocation',
      description: 'Key specialists split across 3+ concurrent operational initiatives.',
      criteria: 'Lead architect only available 20% time; constant context-switching delays design.',
    },
    {
      value: 20,
      level: 3,
      label: 'Unstaffed / Missing Core Expertise',
      description: 'Critical niche skills unstaffed; reliance on unvetted contractors.',
      criteria: 'Nobody on team has prior experience with the target core platform or ERP module.',
    },
  ],
};

export const PROJECT_PREFLIGHT_O5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'O5',
  name: 'Stakeholder & Operational Readiness Alignment',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Business-IT Charter & Handover Alignment',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Unified Business & IT Sign-Off',
      description: 'Business owners, IT ops, and security aligned on charter and KPIs.',
      criteria: 'Receiving operations team has signed off on handover criteria and training plan.',
    },
    {
      value: 5,
      level: 1,
      label: 'Aligned Leadership; End-Users Pending',
      description: 'Department heads aligned; operational end-user onboarding scheduled.',
      criteria: 'Sponsorship strong; business unit champions identified for UAT phase.',
    },
    {
      value: 10,
      level: 2,
      label: 'Friction Between Business & IT',
      description: 'Disagreement between business unit and IT over target workflow.',
      criteria: 'Business expects custom build while IT mandates out-of-the-box COTS configuration.',
    },
    {
      value: 15,
      level: 3,
      label: 'Active Business Resistance',
      description: 'End-user departments actively opposing the new system rollout.',
      criteria: 'Operational teams refuse to assign SMEs for requirements or UAT validation.',
    },
  ],
};

// Backwards-compatible aliases
export const PROJECT_PREFLIGHT_P1 = PROJECT_PREFLIGHT_O1;
export const PROJECT_PREFLIGHT_P2 = PROJECT_PREFLIGHT_O2;
export const PROJECT_PREFLIGHT_P3 = PROJECT_PREFLIGHT_O3;
export const PROJECT_PREFLIGHT_P4 = PROJECT_PREFLIGHT_O4;
export const PROJECT_PREFLIGHT_P5 = PROJECT_PREFLIGHT_O5;

// =========================================================================
// 2B. PROJECT MODE: PART 2 IN-FLIGHT / LIVE DELIVERY (PrjLive, O1–O5)
// Observed Execution Telemetry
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
      label: 'On Schedule (SPI >= 0.95)',
      description: 'Milestones hitting baseline dates with healthy critical path float.',
      criteria: 'Schedule Performance Index >= 0.95; zero critical path milestone slippage.',
    },
    {
      value: 8,
      level: 1,
      label: 'Minor Micro-Slips (<10%)',
      description: 'Minor task delays absorbed without impacting final go-live date.',
      criteria: 'Non-critical tasks delayed 1–2 weeks; recovery plan active within current sprint.',
    },
    {
      value: 16,
      level: 2,
      label: 'Critical Path Slipping (10–25%)',
      description: 'Key integration milestones slipping; go-live date at high risk.',
      criteria: 'SPI between 0.75 and 0.89; sequential bottlenecks pushing UAT start date.',
    },
    {
      value: 25,
      level: 3,
      label: 'Runaway Schedule Delay (>25%)',
      description: 'Severe multi-month slippage; baseline dates no longer credible.',
      criteria: 'SPI < 0.75; repeated re-baselining without root-cause resolution.',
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
      label: 'Optimal Cost Efficiency (CPI >= 0.95)',
      description: 'Burn rate strictly matches completed, verified deliverables.',
      criteria: 'Cost Performance Index >= 0.95; forecast at completion within approved budget.',
    },
    {
      value: 7,
      level: 1,
      label: 'Controlled Variance (CPI 0.85–0.94)',
      description: 'Slight overrun (<10%) explainable by approved scope/rate adjustments.',
      criteria: 'CPI 0.85–0.94; variance tracked and covered within contingency reserve.',
    },
    {
      value: 13,
      level: 2,
      label: 'Accelerating Burn (CPI 0.75–0.84)',
      description: 'High spend rate outpacing working software output.',
      criteria: 'CPI 0.75–0.84; burning >80% of budget while <55% of scope is verified.',
    },
    {
      value: 20,
      level: 3,
      label: 'Runaway Burn / Overrun (CPI < 0.75)',
      description: 'Severe budget depletion requiring emergency executive refinancing.',
      criteria: 'CPI < 0.75; funds will exhaust completely prior to system cutover.',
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
      label: 'Low Defect Rate / Zero Blockers',
      description: 'Automated regression passing; zero open Severity-1/2 defects.',
      criteria: 'Defect escape rate minimal; fixes verified within 24 hours without side effects.',
    },
    {
      value: 7,
      level: 1,
      label: 'Manageable Defect Backlog',
      description: 'Normal QA bug discovery rate; triage keeping pace with build.',
      criteria: 'Bugs logged and closed steadily per sprint; zero architectural rework needed.',
    },
    {
      value: 14,
      level: 2,
      label: 'High Reopen & Regression Rate',
      description: 'Fixing one module breaks adjacent workflows; UAT stalled.',
      criteria: '>25% of closed defects reopen; integration testing blocked by unstable builds.',
    },
    {
      value: 20,
      level: 3,
      label: 'Systemic Build Failure',
      description: 'Unstable codebase; critical data corruption or security flaws in UAT.',
      criteria: 'Showstopper defects accumulating faster than team can triage; cutover impossible.',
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
      label: 'High Psychological Safety & Sustainable Pace',
      description: 'Balanced workload, pair/code reviews, and zero single points of failure.',
      criteria: 'Overtime <5%; documentation current; no single engineer holds exclusive system knowledge.',
    },
    {
      value: 7,
      level: 1,
      label: 'Manageable Delivery Crunch',
      description: 'Temporary sprint crunch near milestones; team morale remains solid.',
      criteria: 'Occasional peak effort before demos, followed by recovery capacity.',
    },
    {
      value: 14,
      level: 2,
      label: 'Chronic Firefighting & Silos',
      description: 'Sustained overtime; heavy reliance on 1–2 "hero" architects.',
      criteria: 'Key lead working 60+ hrs/week; if one architect leaves, delivery halts.',
    },
    {
      value: 20,
      level: 3,
      label: 'Burnout & Attrition Crisis',
      description: 'Key engineers resigning mid-flight; institutional knowledge lost.',
      criteria: 'Active turnover on critical path roles; remaining team paralyzed by technical debt.',
    },
  ],
};

export const PROJECT_O5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'O5',
  name: 'Stakeholder Misalignment & Friction',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Cross-Functional Trust & Reporting Candor',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Transparent Cadence & High Trust',
      description: 'Regular sprint demos with constructive, rapid business feedback.',
      criteria: 'Business SMEs actively participate in demos and sign off on completed stories weekly.',
    },
    {
      value: 5,
      level: 1,
      label: 'Occasional Priority Friction',
      description: 'Minor debates over backlog order resolved in bi-weekly reviews.',
      criteria: 'Stakeholder expectations managed smoothly with transparent status reporting.',
    },
    {
      value: 10,
      level: 2,
      label: 'Status Distortion ("Watermelon" Reporting)',
      description: 'Green status reports masking red operational realities until late.',
      criteria: 'Mid-level leads filter bad news; leadership blindsided by sudden UAT delays.',
    },
    {
      value: 15,
      level: 3,
      label: 'Open Escalation & Blame Warfare',
      description: 'Hostile governance meetings; business and vendors trading blame.',
      criteria: 'Formal contractual disputes threatened; stakeholders refusing to attend UAT sign-off.',
    },
  ],
};

// =========================================================================
// 3. PRODUCT MODE: PART 1 STRATEGIC PRODUCT GOVERNANCE (PrdGov, G1–G5)
// Constant across Discovery, PMF, and Scale phases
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
      description: 'HiPPO-driven roadmap (Highest Paid Person\'s Opinion); zero discovery leeway.',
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
  focusArea: 'Empowered Product Trios vs Feature Factory',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Empowered Product Trio (PM, Design, Tech)',
      description: 'Empowered Product Trio owns problem-solving and discovery experiments.',
      criteria: 'Squad decides what to build to hit outcome KPIs without committee micromanagement.',
    },
    {
      value: 7,
      level: 1,
      label: 'Guided Autonomy with Guardrails',
      description: 'Squads validate solutions within defined strategic themes.',
      criteria: 'Leadership sets quarterly problem themes; squads run autonomous discovery sprints.',
    },
    {
      value: 14,
      level: 2,
      label: 'Feature Factory / Ticket-Takers',
      description: 'PM acts as backlog scribe; engineering executes pre-specified PRDs.',
      criteria: 'Solutions handed down by executives; Product Trio banned from changing scope.',
    },
    {
      value: 20,
      level: 3,
      label: 'Command-and-Control Micromanagement',
      description: 'Every UI copy, flow, and experiment requires VP-level sign-off.',
      criteria: 'Zero empowerment; product team operates purely as an internal agency.',
    },
  ],
};

export const PRODUCT_G4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'G4',
  name: 'Technical Debt & Architectural Capacity',
  category: 'gov',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Protected Refactoring & Platform Modularity',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Protected 20% Architecture & Refactoring Quota',
      description: 'Dedicated sprint capacity keeps platform modular and deployment fast.',
      criteria: 'Continuous refactoring prevents tech debt accumulation; zero architectural veto over speed.',
    },
    {
      value: 7,
      level: 1,
      label: 'Scheduled Quarterly Tech Health Sprints',
      description: 'Tech debt addressed periodically via dedicated hardening sprints.',
      criteria: 'Core architecture stable; minor refactoring prioritized alongside feature work.',
    },
    {
      value: 14,
      level: 2,
      label: 'Feature Pressure Crowding Out Maintenance',
      description: 'Product velocity degrading due to deferred infrastructure upgrades.',
      criteria: 'Every sprint 100% feature-packed; engineers forced to apply brittle workarounds.',
    },
    {
      value: 20,
      level: 3,
      label: 'Architectural Bankruptcy',
      description: 'Legacy monolith prevents basic A/B testing or rapid feature releases.',
      criteria: 'Simple UI changes take months due to tightly coupled legacy backend dependencies.',
    },
  ],
};

export const PRODUCT_G5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'G5',
  name: 'Regulatory, Privacy & Platform Compliance',
  category: 'gov',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Privacy by Design & Compliance Velocity',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Privacy & Compliance by Design',
      description: 'Automated GDPR/SOC2/AI compliance embedded into CI/CD pipelines.',
      criteria: 'Security and legal act as proactive enablers with pre-approved guardrails.',
    },
    {
      value: 5,
      level: 1,
      label: 'Standard Pre-Release Legal Review',
      description: 'Clear compliance checklist integrated into definition of done.',
      criteria: 'Data privacy and security reviews occur smoothly prior to major launches.',
    },
    {
      value: 10,
      level: 2,
      label: 'Late-Stage Legal / Security Bottlenecks',
      description: 'Compliance treated as an afterthought, causing last-minute launch freezes.',
      criteria: 'Features built without legal input get blocked days before public release.',
    },
    {
      value: 15,
      level: 3,
      label: 'Unmitigated Regulatory / Data Exposure',
      description: 'Active violations of privacy, platform terms, or AI governance rules.',
      criteria: 'Customer PII exposed or unconsented data scraping creating existential legal risk.',
    },
  ],
};

// =========================================================================
// 4. PRODUCT MODE: PART 2 OPERATIONAL TRACTION & FLOW (PrdDel, P1–P5)
// Dynamically switches based on active Product Lifecycle Phase
// =========================================================================

// A. PHASE 1: DISCOVERY & 0-TO-1 VALIDATION (P1–P5)
export const PRODUCT_DISC_P1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'P1',
  name: 'Customer Discovery Velocity & Evidence Base',
  category: 'del',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'Weekly Customer Contact & Insight Synthesis',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Continuous Weekly Customer Discovery',
      description: '>5 user discovery sessions/week with structured insight synthesis.',
      criteria: 'Product Trio speaks directly with target users weekly; insights logged in shared repository.',
    },
    {
      value: 8,
      level: 1,
      label: 'Bi-Weekly Structured Interviews',
      description: 'Regular bi-weekly interviews; feedback directly shapes prototypes.',
      criteria: 'Consistent user feedback loop informs sprint priorities before engineering begins.',
    },
    {
      value: 16,
      level: 2,
      label: 'Sporadic Post-Build Feedback',
      description: 'Sporadic ad-hoc interviews; validation happens only after code is built.',
      criteria: 'Discovery treated as a one-off kickoff event rather than an ongoing habit.',
    },
    {
      value: 25,
      level: 3,
      label: 'Zero Customer Contact (Echo Chamber)',
      description: 'Zero customer contact; product built strictly on internal assumptions.',
      criteria: 'Team builds for months in isolation without ever observing a real target user.',
    },
  ],
};

export const PRODUCT_DISC_P2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'P2',
  name: 'Experiment Cycle & Pivot Latency',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Hypothesis Testing & Pivot Speed',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Sub-Week Rapid Experimentation',
      description: '<1 week from prototype hypothesis to validated test result.',
      criteria: 'Fake-door tests, concierge MVPs, and clickable prototypes tested in days.',
    },
    {
      value: 7,
      level: 1,
      label: 'Two-Week Validation Sprints',
      description: '2-week validation cycles matching agile sprint cadence.',
      criteria: 'Clear hypothesis cards with explicit pass/fail kill criteria tested every sprint.',
    },
    {
      value: 13,
      level: 2,
      label: 'Multi-Week Validation Lag',
      description: '4–6 week delays to test simple concept validations.',
      criteria: 'Heavy bureaucracy or engineering overhead slows down basic user testing.',
    },
    {
      value: 20,
      level: 3,
      label: 'Locked Multi-Month Build (No Pivots)',
      description: 'Inability to pivot; teams locked into multi-month build without checkpoints.',
      criteria: 'Waterfall delivery disguised as agile; invalidated ideas still shipped to production.',
    },
  ],
};

export const PRODUCT_DISC_P3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P3',
  name: 'Problem-Solution Fit Signal',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Organic Pull & Early User Urgency',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Strong Organic Pull & Urgency',
      description: 'Strong pull; pilot users actively demand early access and express urgency.',
      criteria: 'Design partners commit time, data, or letters of intent before full build.',
    },
    {
      value: 7,
      level: 1,
      label: 'Confirmed Pain Point & Moderate Pull',
      description: 'Identifiable pain point confirmed; moderate user enthusiasm.',
      criteria: 'Users validate the workflow problem and actively engage in prototype sessions.',
    },
    {
      value: 14,
      level: 2,
      label: 'Luke-Warm "Nice-to-Have" Interest',
      description: 'Users express conceptual interest ("cool idea") but fail to re-engage.',
      criteria: 'High polite praise in interviews, zero behavioral commitment or follow-through.',
    },
    {
      value: 20,
      level: 3,
      label: 'Total Market Apathy',
      description: 'Users do not recognize the problem being solved; zero pull.',
      criteria: 'Solution in search of a problem; target users ignore outreach and prototypes.',
    },
  ],
};

export const PRODUCT_DISC_P4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P4',
  name: 'Prototype Fidelity & Technical Waste',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Lean Smoke Tests vs Premature Engineering',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Zero-Code / Low-Fidelity Smoke Tests',
      description: 'Low-code / Figma / clickable smoke tests used before production engineering.',
      criteria: 'Riskiest value and usability assumptions invalidated cheaply without backend code.',
    },
    {
      value: 7,
      level: 1,
      label: 'Lightweight Throwaway Prototypes',
      description: 'Lightweight functional prototypes built strictly for risky assumptions.',
      criteria: 'Engineering writes minimal disposable spike code to test technical/user feasibility.',
    },
    {
      value: 14,
      level: 2,
      label: 'Over-Engineered Unvalidated Builds',
      description: 'Over-architected full-stack builds for unvalidated hypotheses.',
      criteria: 'Weeks spent on authentication, billing, and scaling before proving core user value.',
    },
    {
      value: 20,
      level: 3,
      label: 'Premature Enterprise Infrastructure',
      description: 'Enterprise infrastructure built before acquiring a single validated user.',
      criteria: 'Full microservices and compliance hardening built on pure guesswork.',
    },
  ],
};

export const PRODUCT_DISC_P5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'P5',
  name: 'Team Validation Alignment',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Cross-Functional Discovery Clarity',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Unified Trio Hypothesis Clarity',
      description: 'Unified Product Trio clarity on what constitutes a successful test.',
      criteria: 'PM, Designer, and Tech Lead co-create experiments and review user recordings together.',
    },
    {
      value: 5,
      level: 1,
      label: 'Minor Metric Debates Resolved Quickly',
      description: 'Minor debates on success metrics resolved quickly via empirical user tests.',
      criteria: 'Team relies on user behavior data rather than internal opinion to settle debates.',
    },
    {
      value: 10,
      level: 2,
      label: 'Cross-Functional Problem Disagreement',
      description: 'Disagreement between Product, Design, and Tech on what problem to solve.',
      criteria: 'Engineers build backend infrastructure while PM and Design are still debating scope.',
    },
    {
      value: 15,
      level: 3,
      label: 'Siloed Hand-Off Execution',
      description: 'Siloed teams; engineering builds in the dark while product guesses scope.',
      criteria: 'Zero shared discovery; engineers never see user feedback or understand the "why".',
    },
  ],
};

// B. PHASE 2: PRODUCT-MARKET FIT (PMF) & RETENTION (P1–P5)
export const PRODUCT_PMF_P1: DimensionDef<0 | 8 | 16 | 25> = {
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
      description: 'Flattening or smiling cohort retention curve; net negative revenue churn.',
      criteria: 'Retained users stabilize above benchmark and expand usage organically over time.',
    },
    {
      value: 8,
      level: 1,
      label: 'Stable Benchmark Retention',
      description: 'Stable retention meeting B2B/B2C SaaS category benchmarks.',
      criteria: 'Churn is predictable, understood, and actively improving across newer cohorts.',
    },
    {
      value: 16,
      level: 2,
      label: 'Leaky Bucket (Downward Slope)',
      description: 'Downward-sloping retention; high top-of-funnel acquisition masking churn.',
      criteria: 'Users try the product once and steadily abandon it over weeks 2–8.',
    },
    {
      value: 25,
      level: 3,
      label: 'Catastrophic Drop-Off',
      description: 'Immediate abandonment; >5% monthly logo churn; severe drop after Day 7.',
      criteria: 'Cohort curves drop toward zero; pouring marketing spend into a broken bucket.',
    },
  ],
};

export const PRODUCT_PMF_P2: DimensionDef<0 | 7 | 13 | 20> = {
  code: 'P2',
  name: 'Core Funnel Activation Rate',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Time-to-Value & Aha Moment Velocity',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Rapid Time-to-Value (>60% Activation)',
      description: '>60% onboarding completion to "Aha!" moment within first session.',
      criteria: 'Self-serve onboarding guides users effortlessly to core value in minutes.',
    },
    {
      value: 7,
      level: 1,
      label: 'Healthy Self-Serve Activation',
      description: 'Industry-standard activation rate; onboarding friction minimal.',
      criteria: 'Majority of qualified signups complete setup and execute core workflow.',
    },
    {
      value: 13,
      level: 2,
      label: 'Steep Onboarding Drop-Offs',
      description: 'Steep funnel drop-offs requiring manual sales or CS hand-holding.',
      criteria: 'Users get stuck during setup/integration and churn before experiencing core value.',
    },
    {
      value: 20,
      level: 3,
      label: 'Broken Activation Funnel (<15%)',
      description: 'Broken onboarding; <15% of signups ever reach core product value.',
      criteria: 'Complex configuration or UX confusion blocks almost all new users at the door.',
    },
  ],
};

export const PRODUCT_PMF_P3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P3',
  name: 'Value Stickiness & Engagement Depth',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'DAU/WAU Ratios & Habit Formation',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Indispensable Daily/Weekly Habit',
      description: 'DAU/WAU ratio >50%; product embedded into core daily workflow.',
      criteria: 'Users rely on the product to do their job; high switching costs due to workflow depth.',
    },
    {
      value: 7,
      level: 1,
      label: 'Consistent Recurring Utility',
      description: 'Consistent weekly or monthly utility aligned with natural use frequency.',
      criteria: 'Active core user base logs in reliably to complete high-value tasks.',
    },
    {
      value: 14,
      level: 2,
      label: 'Shelfware Tendency',
      description: 'Low engagement; users log in once or twice a month at most.',
      criteria: 'Product used only for peripheral reporting; easily cut during budget reviews.',
    },
    {
      value: 20,
      level: 3,
      label: 'Ghost Product',
      description: 'Near-zero active usage; customers forget they hold accounts or licenses.',
      criteria: 'Paid seats sit completely idle; renewal churn is guaranteed.',
    },
  ],
};

export const PRODUCT_PMF_P4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P4',
  name: 'Feature Usage Concentration vs. Bloat',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Pareto Feature Distribution & Code Simplicity',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Focused Core Value Adoption',
      description: '80% of active users utilize the top 3 core features; ruthless simplification.',
      criteria: 'Product experience is crisp, focused, and continuously pruned of unused clutter.',
    },
    {
      value: 7,
      level: 1,
      label: 'Balanced Feature Adoption',
      description: 'Healthy adoption across primary workflows with scheduled deprecation of dead code.',
      criteria: 'New features demonstrably lift core retention metrics.',
    },
    {
      value: 14,
      level: 2,
      label: 'Cluttered UI & One-Off Customizations',
      description: 'Cluttered UI; bespoke features built to appease single demanding prospects.',
      criteria: 'Navigation bloated with niche toggles; core workflow obscured by edge cases.',
    },
    {
      value: 20,
      level: 3,
      label: 'Massive Feature Sprawl (>70% Unused)',
      description: '>70% of shipped features rarely or never touched by active users.',
      criteria: 'High maintenance burden for dead features; UX complexity actively hurts onboarding.',
    },
  ],
};

export const PRODUCT_PMF_P5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'P5',
  name: 'User Friction & Organic Referral',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Net Promoter Score & Word-of-Mouth Virality',
  options: [
    {
      value: 0,
      level: 0,
      label: 'High Advocacy & Organic Word-of-Mouth',
      description: 'High NPS (>60); strong organic user-to-user referral loops.',
      criteria: 'Users spontaneously recommend the product and express strong disappointment if it disappeared.',
    },
    {
      value: 5,
      level: 1,
      label: 'Healthy CSAT & Low Support Load',
      description: 'Positive customer satisfaction; standard, manageable support ticket volume.',
      criteria: 'Users navigate workflows independently with minimal friction.',
    },
    {
      value: 10,
      level: 2,
      label: 'Chronic Usability & Bug Tickets',
      description: 'High volume of repetitive support tickets regarding UX confusion and bugs.',
      criteria: 'CS team overwhelmed answering "how do I..." questions for basic features.',
    },
    {
      value: 15,
      level: 3,
      label: 'Hostile User Sentiment',
      description: 'Frustrated user base; customers actively evaluating and migrating to competitors.',
      criteria: 'Public complaints, angry escalation emails, and high contraction requests.',
    },
  ],
};

// C. PHASE 3: SCALE & EXPANSION (P1–P5)
export const PRODUCT_SCALE_P1: DimensionDef<0 | 8 | 16 | 25> = {
  code: 'P1',
  name: 'Unit Economics & Capital Efficiency — LTV/CAC',
  category: 'del',
  maxPoints: 25,
  weightLabel: '25 pts',
  focusArea: 'LTV/CAC Ratio & Capital Payback Horizon',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Highly Efficient Growth (LTV/CAC > 3.5)',
      description: 'LTV/CAC > 3.5; CAC payback period < 12 months.',
      criteria: 'Strong gross margins (>75%) and net dollar retention >110% fuel profitable scale.',
    },
    {
      value: 8,
      level: 1,
      label: 'Sustainable Unit Economics (LTV/CAC 2.5–3.0)',
      description: 'Healthy LTV/CAC ratio (2.5–3.0) with predictable payback timeline.',
      criteria: 'Customer acquisition and expansion economics validated across primary channels.',
    },
    {
      value: 16,
      level: 2,
      label: 'Margin Compression (LTV/CAC < 1.5)',
      description: 'Rising acquisition costs eating gross margin; payback > 24 months.',
      criteria: 'Paid channels saturating; heavy discounting required to close enterprise deals.',
    },
    {
      value: 25,
      level: 3,
      label: 'Negative Unit Economics',
      description: 'Business loses money on every incremental customer acquired and served.',
      criteria: 'High cloud/support COGS plus churn means scaling accelerates cash burn toward insolvency.',
    },
  ],
};

export const PRODUCT_SCALE_P2: DimensionDef<0 | 7 | 13 | 20> = {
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
      label: 'Continuous Deployment (<2 Weeks)',
      description: 'Idea to production telemetry in <2 weeks via automated CI/CD.',
      criteria: 'Feature flags, trunk-based development, and automated tests enable daily safe deploys.',
    },
    {
      value: 7,
      level: 1,
      label: 'Predictable Bi-Weekly Releases',
      description: 'Reliable bi-weekly production releases with post-launch telemetry.',
      criteria: 'Smooth release train; squads ship incrementally without deployment drama.',
    },
    {
      value: 13,
      level: 2,
      label: 'Multi-Month Release Bottlenecks',
      description: '2–3 month release cycles slowed by manual QA and staging freezes.',
      criteria: 'Batch releases create integration merge hell and slow market feedback.',
    },
    {
      value: 20,
      level: 3,
      label: 'Feature Factory Stalemate (>6 Months)',
      description: 'Releases take >6 months with high rollback rates and deployment panic.',
      criteria: 'Big-bang releases require weekend war rooms and frequently break production.',
    },
  ],
};

export const PRODUCT_SCALE_P3: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P3',
  name: 'Telemetry & Quantitative Observability',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Revenue/Funnel Analytics & Live Observability',
  options: [
    {
      value: 0,
      level: 0,
      label: 'End-to-End Revenue & Funnel Telemetry',
      description: 'Full behavioral event tracking tied directly to cohort and revenue OKRs.',
      criteria: 'Every squad tracks live funnel conversion, feature adoption, and error budgets in real time.',
    },
    {
      value: 7,
      level: 1,
      label: 'Standard Funnel & Operational Logs',
      description: 'Core product funnels and infrastructure logs monitored reliably.',
      criteria: 'PMs and engineers can query user behavior without waiting on data engineering tickets.',
    },
    {
      value: 14,
      level: 2,
      label: 'Analytics Blind Spots',
      description: 'Incomplete tracking; product decisions rely heavily on anecdotal sales claims.',
      criteria: 'Broken event schemas; team cannot accurately measure feature ROI or drop-off points.',
    },
    {
      value: 20,
      level: 3,
      label: 'Completely Blind Cockpit',
      description: 'Zero behavioral telemetry; silent production outages discovered via angry users.',
      criteria: 'Flying completely blind; impossible to correlate code releases with user retention.',
    },
  ],
};

export const PRODUCT_SCALE_P4: DimensionDef<0 | 7 | 14 | 20> = {
  code: 'P4',
  name: 'Platform Scalability & Incident Drag',
  category: 'del',
  maxPoints: 20,
  weightLabel: '20 pts',
  focusArea: 'Elastic Scaling & Production Reliability',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Elastic Auto-Scaling (99.99% Uptime)',
      description: 'Multi-tenant architecture scales effortlessly under load; zero manual toil.',
      criteria: 'Automated failover, low p99 latency, and minimal on-call page fatigue.',
    },
    {
      value: 7,
      level: 1,
      label: 'Manageable Scaling Capacity',
      description: 'Occasional traffic spikes handled via planned sprint infrastructure upgrades.',
      criteria: 'System reliability meets enterprise SLAs with rare minor incidents.',
    },
    {
      value: 14,
      level: 2,
      label: 'Frequent Outages & Firefighting',
      description: 'Recurring downtime during peak usage; engineers stuck in reactive support.',
      criteria: '>30% of engineering capacity consumed patching production incidents and slow queries.',
    },
    {
      value: 20,
      level: 3,
      label: 'Architectural Collapse Under Load',
      description: 'Database locks and cascading failures halt customer onboarding.',
      criteria: 'Enterprise clients threatening SLA breach penalties due to chronic platform instability.',
    },
  ],
};

export const PRODUCT_SCALE_P5: DimensionDef<0 | 5 | 10 | 15> = {
  code: 'P5',
  name: 'Team Flow & Cognitive Context Switching',
  category: 'del',
  maxPoints: 15,
  weightLabel: '15 pts',
  focusArea: 'Stream-Aligned Squads & Cognitive Load',
  options: [
    {
      value: 0,
      level: 0,
      label: 'Stream-Aligned Autonomous Squads',
      description: 'Dedicated squads with clear domain boundaries and minimal dependencies.',
      criteria: 'Teams ship end-to-end value independently with high engineering satisfaction.',
    },
    {
      value: 5,
      level: 1,
      label: 'Coordinated Cross-Squad Dependencies',
      description: 'Manageable dependencies resolved smoothly at lightweight sync gates.',
      criteria: 'Clear internal API contracts prevent teams from blocking one another.',
    },
    {
      value: 10,
      level: 2,
      label: 'Fragmented Multi-Account Focus',
      description: 'Engineers split across 3+ competing product lines or custom client forks.',
      criteria: 'Heavy context-switching destroys deep work and doubles lead time.',
    },
    {
      value: 15,
      level: 3,
      label: 'Organizational Paralysis & Attrition',
      description: 'Severe burnout, cross-team blame, and loss of principal engineers.',
      criteria: 'Adding more headcount slows delivery further due to communication overhead.',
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
    if (phaseId === 'preflight') {
      return [
        PROJECT_PREFLIGHT_O1,
        PROJECT_PREFLIGHT_O2,
        PROJECT_PREFLIGHT_O3,
        PROJECT_PREFLIGHT_O4,
        PROJECT_PREFLIGHT_O5,
      ];
    }
    return [PROJECT_O1, PROJECT_O2, PROJECT_O3, PROJECT_O4, PROJECT_O5];
  }

  // Product Mode
  if (category === 'gov') {
    return [PRODUCT_G1, PRODUCT_G2, PRODUCT_G3, PRODUCT_G4, PRODUCT_G5];
  }

  // Product Mode Part 2 dynamically swaps by Phase
  if (phaseId === 'discovery') {
    return [
      PRODUCT_DISC_P1,
      PRODUCT_DISC_P2,
      PRODUCT_DISC_P3,
      PRODUCT_DISC_P4,
      PRODUCT_DISC_P5,
    ];
  }
  if (phaseId === 'scale') {
    return [
      PRODUCT_SCALE_P1,
      PRODUCT_SCALE_P2,
      PRODUCT_SCALE_P3,
      PRODUCT_SCALE_P4,
      PRODUCT_SCALE_P5,
    ];
  }
  // Default to PMF (Phase 2)
  return [
    PRODUCT_PMF_P1,
    PRODUCT_PMF_P2,
    PRODUCT_PMF_P3,
    PRODUCT_PMF_P4,
    PRODUCT_PMF_P5,
  ];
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
  // In-Flight / Live Delivery (O1–O5)
  o1: 0 | 8 | 16 | 25;
  o2: 0 | 7 | 13 | 20;
  o3: 0 | 7 | 14 | 20;
  o4: 0 | 7 | 14 | 20;
  o5: 0 | 5 | 10 | 15;
  // Pre-Flight Scoping (O1–O5 stored independently so switching phases preserves answers)
  p1: 0 | 8 | 16 | 25;
  p2: 0 | 7 | 13 | 20;
  p3: 0 | 7 | 14 | 20;
  p4: 0 | 7 | 14 | 20;
  p5: 0 | 5 | 10 | 15;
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
    p1: 8,
    p2: 7,
    p3: 7,
    p4: 7,
    p5: 5,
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
// 7. DETERMINISTIC CALCULATION ENGINE (LOCKED NONLINEAR PENALTIES)
// =========================================================================

export function calculateDualModeDGRF(
  mode: GovernanceMode,
  phaseId: string,
  projectScores: ProjectScores,
  productScores: ProductScores
): DualModeEvaluation {
  if (mode === 'project') {
    const isPreFlight = phaseId === 'preflight';
    const rawGov =
      projectScores.d1 +
      projectScores.d2 +
      projectScores.d3 +
      projectScores.d4 +
      projectScores.d5;

    // LOCKED Project Mode Penalty Formula:
    // if (D1 === 25 && D2 >= 13) PrjGov = Math.min(100, rawPrjGov + 10)
    const govPenaltyActive = projectScores.d1 === 25 && projectScores.d2 >= 13;
    const govPenalty = govPenaltyActive ? 10 : 0;
    const totalGov = Math.min(100, rawGov + govPenalty);

    const rawDel = isPreFlight
      ? projectScores.p1 +
        projectScores.p2 +
        projectScores.p3 +
        projectScores.p4 +
        projectScores.p5
      : projectScores.o1 +
        projectScores.o2 +
        projectScores.o3 +
        projectScores.o4 +
        projectScores.o5;

    const delPenalty = 0;
    const totalDel = Math.min(100, rawDel);

    // Quadrant logic (threshold = 50)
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
        description:
          'Multi-Vector Collapse: Paralyzed governance combined with runaway schedule, budget depletion, and regression defects.',
        clinicalAction: '72-Hour Capital Freeze & Immediate Steering Committee Restructuring.',
      },
      Q2: {
        id: 'Q2',
        name: 'Fragile Governance',
        badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        hexColor: '#F59E0B',
        themeColor: '#f59e0b',
        urgency: 'HIGH',
        description:
          'Decoupled Governance Vulnerability: Heroic delivery team temporarily compensating for toxic procurement or absentee sponsorship.',
        clinicalAction: 'Lock Scope Intake & Re-anchor Single Accountable Executive Sponsor.',
      },
      Q3: {
        id: 'Q3',
        name: 'Resilient Equilibrium',
        badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        hexColor: '#10B981',
        themeColor: '#10b981',
        urgency: 'STABLE',
        description:
          'Target Enterprise Operating Model: Single empowered mandate, outcome-aligned contract, and predictable delivery velocity.',
        clinicalAction: 'Defend Team Autonomy & Maintain Zero-Sum Scope Control.',
      },
      Q4: {
        id: 'Q4',
        name: 'Execution Constraint',
        badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
        hexColor: '#0EA5E9',
        themeColor: '#0ea5e9',
        urgency: 'MODERATE',
        description:
          'Operational Friction: Robust governance and executive mandate, but execution choked by technical debt or legacy coupling.',
        clinicalAction: 'Slash Work-in-Progress (WIP) by 40% & Automate CI/CD Regression Tooling.',
      },
    };

    const phaseObj = PROJECT_PHASES.find((p) => p.id === phaseId) || PROJECT_PHASES[1];

    const bufferActive =
      (totalGov >= 40 && totalGov <= 60) || (totalDel >= 40 && totalDel <= 60);

    const dimensionBreakdown: DimensionScoreItem[] = isPreFlight
      ? [
          { code: 'D1', name: 'Authority', category: 'gov', value: projectScores.d1, max: 25, normPercent: (projectScores.d1 / 25) * 100 },
          { code: 'D2', name: 'Procurement', category: 'gov', value: projectScores.d2, max: 20, normPercent: (projectScores.d2 / 20) * 100 },
          { code: 'D3', name: 'Scope Control', category: 'gov', value: projectScores.d3, max: 20, normPercent: (projectScores.d3 / 20) * 100 },
          { code: 'D4', name: 'Contingency', category: 'gov', value: projectScores.d4, max: 20, normPercent: (projectScores.d4 / 20) * 100 },
          { code: 'D5', name: 'Architecture', category: 'gov', value: projectScores.d5, max: 15, normPercent: (projectScores.d5 / 15) * 100 },
          { code: 'O1', name: 'Schedule Realism', category: 'del', value: projectScores.p1, max: 25, normPercent: (projectScores.p1 / 25) * 100 },
          { code: 'O2', name: 'Budget Integrity', category: 'del', value: projectScores.p2, max: 20, normPercent: (projectScores.p2 / 20) * 100 },
          { code: 'O3', name: 'Test Readiness', category: 'del', value: projectScores.p3, max: 20, normPercent: (projectScores.p3 / 20) * 100 },
          { code: 'O4', name: 'Team Readiness', category: 'del', value: projectScores.p4, max: 20, normPercent: (projectScores.p4 / 20) * 100 },
          { code: 'O5', name: 'Ops Alignment', category: 'del', value: projectScores.p5, max: 15, normPercent: (projectScores.p5 / 15) * 100 },
        ]
      : [
          { code: 'D1', name: 'Authority', category: 'gov', value: projectScores.d1, max: 25, normPercent: (projectScores.d1 / 25) * 100 },
          { code: 'D2', name: 'Procurement', category: 'gov', value: projectScores.d2, max: 20, normPercent: (projectScores.d2 / 20) * 100 },
          { code: 'D3', name: 'Scope Control', category: 'gov', value: projectScores.d3, max: 20, normPercent: (projectScores.d3 / 20) * 100 },
          { code: 'D4', name: 'Contingency', category: 'gov', value: projectScores.d4, max: 20, normPercent: (projectScores.d4 / 20) * 100 },
          { code: 'D5', name: 'Architecture', category: 'gov', value: projectScores.d5, max: 15, normPercent: (projectScores.d5 / 15) * 100 },
          { code: 'O1', name: 'Schedule Drift', category: 'del', value: projectScores.o1, max: 25, normPercent: (projectScores.o1 / 25) * 100 },
          { code: 'O2', name: 'Burn Velocity', category: 'del', value: projectScores.o2, max: 20, normPercent: (projectScores.o2 / 20) * 100 },
          { code: 'O3', name: 'Defect Density', category: 'del', value: projectScores.o3, max: 20, normPercent: (projectScores.o3 / 20) * 100 },
          { code: 'O4', name: 'Cognitive Load', category: 'del', value: projectScores.o4, max: 20, normPercent: (projectScores.o4 / 20) * 100 },
          { code: 'O5', name: 'Friction', category: 'del', value: projectScores.o5, max: 15, normPercent: (projectScores.o5 / 15) * 100 },
        ];

    const penaltyMessage = govPenaltyActive
      ? 'D1=25 (Absent / Paralyzed Sponsor) combined with D2>=13 (Uncapped T&M / Uncommitted Internal Support) activates the +10 Nonlinear Interaction Penalty on PrjGov.'
      : null;

    return {
      mode: 'project',
      phase: phaseObj.id,
      phaseName: phaseObj.name,
      govAxisName: 'Structural Governance (PrjGov)',
      delAxisName: isPreFlight ? 'Pre-Flight Scoping Readiness (PrjPreFlight)' : 'Operational Delivery (PrjDel)',
      rawGov,
      govPenalty,
      totalGov,
      rawDel,
      delPenalty,
      totalDel,
      quadrant: quadrantMap[qId],
      penaltyActive: govPenaltyActive,
      penaltyMessage,
      bufferZone: {
        active: bufferActive,
        explanation: bufferActive
          ? 'Score falls within the metastable [40, 60] buffer zone. Comprehensive qualitative gate audit recommended.'
          : 'Scores reside outside the transitional buffer zone corridor.',
      },
      dimensionBreakdown,
      immediate72HourReset: {
        title: isPreFlight ? 'Pre-Flight Scoping Gate Remediation Mandate' : 'Project Governance 72-Hour Reset Directive',
        action: isPreFlight
          ? qId === 'Q1'
            ? 'Impose immediate Project Kickoff Stop-Work; reject unvetted milestone commitments and dissolve multi-stakeholder consensus steering committee.'
            : qId === 'Q2'
            ? 'Lock pre-flight scope baseline; re-negotiate procurement milestone gating with single accountable executive sponsor sign-off.'
            : qId === 'Q4'
            ? 'Run Quantitative Schedule Risk Analysis (QSRA); de-scope non-critical epics to align with ring-fenced engineering staffing capacity.'
            : 'Sign off Phase-0 baseline charter and lock in dedicated key architecture lead allocations.'
          : qId === 'Q1'
          ? 'Issue immediate 72-Hour Capital Freeze & dissolve multi-stakeholder consensus committee.'
          : qId === 'Q2'
          ? 'Lock scope intake; establish formal zero-sum CCB with unilateral sponsor sign-off.'
          : qId === 'Q4'
          ? 'Slash Work-In-Progress by 40%; suspend non-critical status meetings to automate test CI/CD.'
          : 'Protect team charter and lock in long-term key architecture retention packages.',
        deliverable: isPreFlight
          ? qId === 'Q1'
            ? 'Executive Stop-Work notice & revised project business case with single accountable sponsor veto.'
            : qId === 'Q2'
            ? 'Signed sponsor scope baseline freeze memorandum and commercial milestone renegotiation schedule.'
            : qId === 'Q4'
            ? 'P80 probabilistic schedule model and ring-fenced staffing commitment agreement.'
            : 'Phase-0 gate sign-off brief confirming feasibility and verified baseline commitments.'
          : qId === 'Q1'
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

  // LOCKED Product Mode Nonlinear Penalty Rules per Phase:
  // 2. Discovery: if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)
  // 3. PMF:       if (P1 === 25 && P2 >= 13) PrdDel = Math.min(100, rawPrdDel + 12)
  // 4. Scale:     if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)
  let penaltyActive = false;
  let penaltyMessage: string | null = null;

  if (phaseObj.id === 'discovery') {
    penaltyActive = productScores.p1 === 25 && productScores.p4 >= 14;
    if (penaltyActive) {
      penaltyMessage =
        'P1=25 (Zero Customer Contact) combined with P4>=14 (Over-Engineered Unvalidated Builds) triggers the +12 Discovery Failure Penalty on PrdDel.';
    }
  } else if (phaseObj.id === 'scale') {
    penaltyActive = productScores.p1 === 25 && productScores.p4 >= 14;
    if (penaltyActive) {
      penaltyMessage =
        'P1=25 (Negative Unit Economics) combined with P4>=14 (Platform Scalability Drag) triggers the +12 Scale Collapse Penalty on PrdDel.';
    }
  } else {
    penaltyActive = productScores.p1 === 25 && productScores.p2 >= 13;
    if (penaltyActive) {
      penaltyMessage =
        'P1=25 (Catastrophic Drop-Off) combined with P2>=13 (Steep / Broken Activation Funnel) triggers the +12 Blind Leaky Bucket Penalty on PrdDel.';
    }
  }

  const delPenalty = penaltyActive ? 12 : 0;
  const totalDel = Math.min(100, rawDel + delPenalty);

  // Quadrant logic (threshold = 50)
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
      description:
        'Terminal Irrelevance: Executive HiPPO-driven feature factory combined with catastrophic cohort churn and blind telemetry.',
      clinicalAction: 'Immediate Feature Freeze & Strategic Pivot / Sunset Audit.',
    },
    Q2: {
      id: 'Q2',
      name: 'Zombie Product',
      badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      hexColor: '#F59E0B',
      themeColor: '#f59e0b',
      urgency: 'HIGH',
      description:
        'Feature Factory Trap: High delivery velocity and code output, but zero customer discovery; features go completely unused.',
      clinicalAction: 'Abolish Output Roadmaps & Mandate Weekly Continuous Customer Discovery.',
    },
    Q3: {
      id: 'Q3',
      name: 'Product-Led Engine',
      badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      hexColor: '#10B981',
      themeColor: '#10b981',
      urgency: 'STABLE',
      description:
        'Scalable Discovery Engine: Autonomous Product Trios, flattening retention curves, deep quantitative telemetry, and healthy unit economics.',
      clinicalAction: 'Scale Footprint & Insulate Trios from Executive Bureaucracy.',
    },
    Q4: {
      id: 'Q4',
      name: 'Platform Bottleneck',
      badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      hexColor: '#0EA5E9',
      themeColor: '#0ea5e9',
      urgency: 'MODERATE',
      description:
        'Technical Debt Obstacle: Strong user empathy and problem validation, but flow choked by legacy architecture, compliance, or release bureaucracy.',
      clinicalAction: 'Dedicate 40% Capacity to Architectural Refactoring & CI/CD Automation.',
    },
  };

  const bufferActive =
    (totalGov >= 40 && totalGov <= 60) || (totalDel >= 40 && totalDel <= 60);

  let p1Label = 'Retention';
  let p2Label = 'Activation';
  let p3Label = 'Stickiness';
  let p4Label = 'Feature Focus';
  let p5Label = 'Referral';

  if (phaseObj.id === 'discovery') {
    p1Label = 'Discovery Vel';
    p2Label = 'Pivot Latency';
    p3Label = 'Fit Signal';
    p4Label = 'Prototype Fid';
    p5Label = 'Team Align';
  } else if (phaseObj.id === 'scale') {
    p1Label = 'Unit Econ';
    p2Label = 'Cycle Time';
    p3Label = 'Telemetry';
    p4Label = 'Scalability';
    p5Label = 'Team Flow';
  }

  const dimensionBreakdown: DimensionScoreItem[] = [
    { code: 'G1', name: 'Vision', category: 'gov', value: productScores.g1, max: 25, normPercent: (productScores.g1 / 25) * 100 },
    { code: 'G2', name: 'Capital', category: 'gov', value: productScores.g2, max: 20, normPercent: (productScores.g2 / 20) * 100 },
    { code: 'G3', name: 'Autonomy', category: 'gov', value: productScores.g3, max: 20, normPercent: (productScores.g3 / 20) * 100 },
    { code: 'G4', name: 'Tech Debt', category: 'gov', value: productScores.g4, max: 20, normPercent: (productScores.g4 / 20) * 100 },
    { code: 'G5', name: 'Compliance', category: 'gov', value: productScores.g5, max: 15, normPercent: (productScores.g5 / 15) * 100 },
    { code: 'P1', name: p1Label, category: 'del', value: productScores.p1, max: 25, normPercent: (productScores.p1 / 25) * 100 },
    { code: 'P2', name: p2Label, category: 'del', value: productScores.p2, max: 20, normPercent: (productScores.p2 / 20) * 100 },
    { code: 'P3', name: p3Label, category: 'del', value: productScores.p3, max: 20, normPercent: (productScores.p3 / 20) * 100 },
    { code: 'P4', name: p4Label, category: 'del', value: productScores.p4, max: 20, normPercent: (productScores.p4 / 20) * 100 },
    { code: 'P5', name: p5Label, category: 'del', value: productScores.p5, max: 15, normPercent: (productScores.p5 / 15) * 100 },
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
