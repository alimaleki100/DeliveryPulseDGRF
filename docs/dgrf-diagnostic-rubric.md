# DGRF Diagnostic Rubric: Complete Questions, Options & Hover Criteria

> **Canonical Locked Specification** — Synchronized with the DeliveryPulse interactive diagnostic engine ([`app/src/lib/engine/dual-mode-engine.ts`](../app/src/lib/engine/dual-mode-engine.ts)).

---

## MODE 1: PROJECT HEALTH ASSESSMENT (`DGRF-Project`)

### PART 1: STRUCTURAL GOVERNANCE (`PrjGov` — 0 to 100 pts)
*(Applies to both Project Phases: **Pre-Flight Scoping** and **In-Flight / Live Delivery**)*

#### D1: Decision Authority & Executive Mandate (Max: 25 pts)
* **Level 0 (0 pts) — Single Accountable Executive:** Single empowered sponsor with full budget and scope authority.
  * *Hover Criteria:* One named executive owns P&L and scope trade-offs; zero committee bottlenecks.
* **Level 1 (8 pts) — Clear Sponsor with Friction Cadence:** Clear sponsor, but cross-functional escalation is slow.
  * *Hover Criteria:* Sponsor exists, but cross-departmental dependencies take >2 weeks to resolve.
* **Level 2 (16 pts) — Steering Committee with Diffuse Authority:** Steering committee with diffuse accountability and delayed decisions.
  * *Hover Criteria:* Decisions require multi-party consensus; no single person can kill or de-scope features.
* **Level 3 (25 pts) — Absent / Paralyzed Sponsor:** Unassigned sponsor or political deadlock; no final tie-breaker.
  * *Hover Criteria:* Sponsor has changed repeatedly or is disengaged; critical blockers sit unresolved for >30 days.

#### D2: Delivery Commitment & Vendor / Internal SLA (Max: 20 pts)
* **Level 0 (0 pts) — Binding Outcome SLA / Dedicated Capacity:** Outcome-aligned vendor contract OR ring-fenced internal capacity with binding delivery SLAs.
  * *Hover Criteria:* Vendor payments tied to verified milestones, or internal teams formally committed with protected capacity and clear acceptance gates.
* **Level 1 (7 pts) — Capped T&M / Planned Sprint Commitments:** Capped T&M with milestone sign-offs OR formal internal resource allocation with standard escalation SLAs.
  * *Hover Criteria:* Vendor burn is capped by gate reviews, or internal dependencies are backed by approved sprint commitments.
* **Level 2 (13 pts) — Uncapped T&M / "Best-Effort" Internal Support:** Vague SOW with uncapped T&M OR informal internal "best-effort" support with no SLA.
  * *Hover Criteria:* Vendor bills hours without deliverable accountability, or internal teams help "when they have spare time" with zero binding dates.
* **Level 3 (20 pts) — Misaligned Vendor / Uncommitted Internal Teams:** Adversarial vendor lock-in OR critical internal teams completely unallocated and unaccountable for delays.
  * *Hover Criteria:* Vendor profits from delays, or internal bottleneck teams treat the project as lowest priority with zero consequence for missed dates.

#### D3: Scope Governance & Baseline Integrity (Max: 20 pts)
* **Level 0 (0 pts) — Hardened Baseline & Formal CCB:** Ring-fenced MVP baseline with strict Change Control Board.
  * *Hover Criteria:* Every scope addition requires explicit budget, timeline, or trade-off approval.
* **Level 1 (7 pts) — Managed Backlog with Minor Creep:** Managed backlog with minor informal additions.
  * *Hover Criteria:* Minor enhancements absorbed within sprint buffer without moving critical path dates.
* **Level 2 (14 pts) — Informal Scope Creep:** Frequent unpriced scope additions via direct stakeholder pings.
  * *Hover Criteria:* Engineers build unvetted requests from side channels; baseline is outdated.
* **Level 3 (20 pts) — Uncontrolled Feature Sprawl:** Unbounded scope expansion; "everything is P1" mandate.
  * *Hover Criteria:* Original business case abandoned; requirements change weekly without baseline resets.

#### D4: Contingency & Reserve Governance (Max: 20 pts)
* **Level 0 (0 pts) — Ring-Fenced Risk Reserve (15–20%):** Dedicated risk reserve (15–20%) governed by explicit release triggers.
  * *Hover Criteria:* Separate management and contingency reserves backed by quantified risk register.
* **Level 1 (7 pts) — Modest Reserve (10–14%):** Modest buffer (10–14%) for known technical unknowns.
  * *Hover Criteria:* Standard 10% buffer included in budget, though release rules are informal.
* **Level 2 (14 pts) — Depleted Reserve (<5%):** Minimal reserve (<5%) already consumed early in lifecycle.
  * *Hover Criteria:* Contingency exhausted before build completion; any new risk causes budget overrun.
* **Level 3 (20 pts) — Zero Buffer / Optimistic Budgeting:** Zero contingency; budget assumes 100% best-case execution.
  * *Hover Criteria:* Estimates padded downward to win approval; zero financial cushion for integration delays.

#### D5: Architectural Complexity & Legacy Drag (Max: 15 pts)
* **Level 0 (0 pts) — Decoupled Modern Architecture:** Decoupled interfaces with sandboxed integration testing.
  * *Hover Criteria:* Clean APIs, automated CI/CD pipelines, and isolated test environments available from Day 1.
* **Level 1 (5 pts) — Known Monolith with Clear APIs:** Known legacy touchpoints with documented integration contracts.
  * *Hover Criteria:* Legacy dependencies mapped early with dedicated middleware/adapter team support.
* **Level 2 (10 pts) — Undocumented Legacy Dependencies:** Heavy coupling to brittle legacy systems with undocumented schemas.
  * *Hover Criteria:* Upstream data models undocumented; integration requires reverse-engineering live systems.
* **Level 3 (15 pts) — Spaghetti Monolith / Custom Fork:** Deep core-system customization with fragile point-to-point hacks.
  * *Hover Criteria:* High-risk core ERP/database modifications; single deployment breaks multiple downstream apps.

---

### PART 2: OPERATIONAL DELIVERY (`PrjDel` — 0 to 100 pts)

#### PHASE 1: PRE-FLIGHT SCOPING (`PrjPreFlight` — Readiness & Realism Before Capital Commit)

##### O1: Schedule Realism & Critical Path Feasibility (Max: 25 pts)
* **Level 0 (0 pts) — Bottom-Up Validated Schedule:** Engineering-led bottom-up estimates with validated critical path.
  * *Hover Criteria:* Task durations validated by delivery leads with explicit dependency buffers.
* **Level 1 (8 pts) — Slight Compression (<10%):** Achievable target date with minor parallel-track assumptions.
  * *Hover Criteria:* Timeline tight but feasible if key external dependencies deliver on schedule.
* **Level 2 (16 pts) — Top-Down Arbitrary Deadline:** Management-imposed date disconnected from WBS effort.
  * *Hover Criteria:* Go-live date announced publicly before technical architecture or effort sizing completed.
* **Level 3 (25 pts) — Fantasy / Hard-Coded Mandate:** Physically impossible timeline ignoring mandatory regulatory/vendor lead times.
  * *Hover Criteria:* Required vendor/security approvals exceed total project calendar duration.

##### O2: Budget & Resource Estimation Integrity (Max: 20 pts)
* **Level 0 (0 pts) — Fully Costed TCO & Licensing:** Complete CapEx/OpEx model including environments, licenses, and hypercare.
  * *Hover Criteria:* All third-party licensing, cloud infra, and post-launch support costs funded upfront.
* **Level 1 (7 pts) — Core Build Costed; Minor Gaps:** Core build funded; minor operational/training costs still being finalized.
  * *Hover Criteria:* 90%+ of delivery cost locked; minor change-management budget pending sign-off.
* **Level 2 (13 pts) — Under-Scoped Integration / Data Migration:** Data cleansing and legacy migration effort severely underestimated.
  * *Hover Criteria:* Budget covers software licenses but ignores complex historical data migration.
* **Level 3 (20 pts) — Order-of-Magnitude Guesswork:** Rough ballpark figure locked as fixed budget without discovery.
  * *Hover Criteria:* No bottom-up resource plan; funding will run out before UAT begins.

##### O3: Quality & Test Environment Readiness (Max: 20 pts)
* **Level 0 (0 pts) — Dedicated Staging & Test Data Ready:** Isolated QA/UAT environments and anonymized test data provisioned.
  * *Hover Criteria:* Automated test harness and representative production-like datasets ready before Sprint 1.
* **Level 1 (7 pts) — Environment Provisioning Scheduled:** Environments scoped and scheduled prior to integration phase.
  * *Hover Criteria:* Cloud/sandbox environments ordered with clear SLA before build completes.
* **Level 2 (14 pts) — Shared / Contended Test Environments:** Multiple projects sharing single unstable QA environment.
  * *Hover Criteria:* No dedicated UAT sandbox; testing blocked by other teams' releases.
* **Level 3 (20 pts) — No Non-Prod Environment:** Zero staging environment; testing planned directly in production.
  * *Hover Criteria:* Third-party vendor APIs lack sandbox access; high risk of corrupted live data.

##### O4: Team Allocation & Skill Readiness (Max: 20 pts)
* **Level 0 (0 pts) — Dedicated Cross-Functional Squad:** Dedicated, onboarded team with proven domain and stack experience.
  * *Hover Criteria:* Key architects, engineers, and BAs 100% allocated with zero split-project duties.
* **Level 1 (7 pts) — Core Leads Onboarded; Hiring Minor Roles:** Tech leads in place; 1–2 standard roles in final onboarding.
  * *Hover Criteria:* Critical path skills secured; minor capacity ramp-up planned in first 2 weeks.
* **Level 2 (14 pts) — Fractional / Matrixed Allocation:** Key specialists split across 3+ concurrent operational initiatives.
  * *Hover Criteria:* Lead architect only available 20% time; constant context-switching delays design.
* **Level 3 (20 pts) — Unstaffed / Missing Core Expertise:** Critical niche skills unstaffed; reliance on unvetted contractors.
  * *Hover Criteria:* Nobody on team has prior experience with the target core platform or ERP module.

##### O5: Stakeholder & Operational Readiness Alignment (Max: 15 pts)
* **Level 0 (0 pts) — Unified Business & IT Sign-Off:** Business owners, IT ops, and security aligned on charter and KPIs.
  * *Hover Criteria:* Receiving operations team has signed off on handover criteria and training plan.
* **Level 1 (5 pts) — Aligned Leadership; End-Users Pending:** Department heads aligned; operational end-user onboarding scheduled.
  * *Hover Criteria:* Sponsorship strong; business unit champions identified for UAT phase.
* **Level 2 (10 pts) — Friction Between Business & IT:** Disagreement between business unit and IT over target workflow.
  * *Hover Criteria:* Business expects custom build while IT mandates out-of-the-box COTS configuration.
* **Level 3 (15 pts) — Active Business Resistance:** End-user departments actively opposing the new system rollout.
  * *Hover Criteria:* Operational teams refuse to assign SMEs for requirements or UAT validation.

---

#### PHASE 2: IN-FLIGHT / LIVE DELIVERY (`PrjLive` — Observed Execution Telemetry)

##### O1: Schedule Drift & Critical Path Delay (Max: 25 pts)
* **Level 0 (0 pts) — On Schedule (SPI >= 0.95):** Milestones hitting baseline dates with healthy critical path float.
  * *Hover Criteria:* Schedule Performance Index >= 0.95; zero critical path milestone slippage.
* **Level 1 (8 pts) — Minor Micro-Slips (<10%):** Minor task delays absorbed without impacting final go-live date.
  * *Hover Criteria:* Non-critical tasks delayed 1–2 weeks; recovery plan active within current sprint.
* **Level 2 (16 pts) — Critical Path Slipping (10–25%):** Key integration milestones slipping; go-live date at high risk.
  * *Hover Criteria:* SPI between 0.75 and 0.89; sequential bottlenecks pushing UAT start date.
* **Level 3 (25 pts) — Runaway Schedule Delay (>25%):** Severe multi-month slippage; baseline dates no longer credible.
  * *Hover Criteria:* SPI < 0.75; repeated re-baselining without root-cause resolution.

##### O2: Budget Burn Velocity vs. Earned Value (Max: 20 pts)
* **Level 0 (0 pts) — Optimal Cost Efficiency (CPI >= 0.95):** Burn rate strictly matches completed, verified deliverables.
  * *Hover Criteria:* Cost Performance Index >= 0.95; forecast at completion within approved budget.
* **Level 1 (7 pts) — Controlled Variance (CPI 0.85–0.94):** Slight overrun (<10%) explainable by approved scope/rate adjustments.
  * *Hover Criteria:* CPI 0.85–0.94; variance tracked and covered within contingency reserve.
* **Level 2 (13 pts) — Accelerating Burn (CPI 0.75–0.84):** High spend rate outpacing working software output.
  * *Hover Criteria:* CPI 0.75–0.84; burning >80% of budget while <55% of scope is verified.
* **Level 3 (20 pts) — Runaway Burn / Overrun (CPI < 0.75):** Severe budget depletion requiring emergency executive refinancing.
  * *Hover Criteria:* CPI < 0.75; funds will exhaust completely prior to system cutover.

##### O3: Defect Density & Unplanned Regression (Max: 20 pts)
* **Level 0 (0 pts) — Low Defect Rate / Zero Blockers:** Automated regression passing; zero open Severity-1/2 defects.
  * *Hover Criteria:* Defect escape rate minimal; fixes verified within 24 hours without side effects.
* **Level 1 (7 pts) — Manageable Defect Backlog:** Normal QA bug discovery rate; triage keeping pace with build.
  * *Hover Criteria:* Bugs logged and closed steadily per sprint; zero architectural rework needed.
* **Level 2 (14 pts) — High Reopen & Regression Rate:** Fixing one module breaks adjacent workflows; UAT stalled.
  * *Hover Criteria:* >25% of closed defects reopen; integration testing blocked by unstable builds.
* **Level 3 (20 pts) — Systemic Build Failure:** Unstable codebase; critical data corruption or security flaws in UAT.
  * *Hover Criteria:* Showstopper defects accumulating faster than team can triage; cutover impossible.

##### O4: Team Cognitive Load & Key-Person Risk (Max: 20 pts)
* **Level 0 (0 pts) — High Psychological Safety & Sustainable Pace:** Balanced workload, pair/code reviews, and zero single points of failure.
  * *Hover Criteria:* Overtime <5%; documentation current; no single engineer holds exclusive system knowledge.
* **Level 1 (7 pts) — Manageable Delivery Crunch:** Temporary sprint crunch near milestones; team morale remains solid.
  * *Hover Criteria:* Occasional peak effort before demos, followed by recovery capacity.
* **Level 2 (14 pts) — Chronic Firefighting & Silos:** Sustained overtime; heavy reliance on 1–2 "hero" architects.
  * *Hover Criteria:* Key lead working 60+ hrs/week; if one architect leaves, delivery halts.
* **Level 3 (20 pts) — Burnout & Attrition Crisis:** Key engineers resigning mid-flight; institutional knowledge lost.
  * *Hover Criteria:* Active turnover on critical path roles; remaining team paralyzed by technical debt.

##### O5: Stakeholder Misalignment & Friction (Max: 15 pts)
* **Level 0 (0 pts) — Transparent Cadence & High Trust:** Regular sprint demos with constructive, rapid business feedback.
  * *Hover Criteria:* Business SMEs actively participate in demos and sign off on completed stories weekly.
* **Level 1 (5 pts) — Occasional Priority Friction:** Minor debates over backlog order resolved in bi-weekly reviews.
  * *Hover Criteria:* Stakeholder expectations managed smoothly with transparent status reporting.
* **Level 2 (10 pts) — Status Distortion ("Watermelon" Reporting):** Green status reports masking red operational realities until late.
  * *Hover Criteria:* Mid-level leads filter bad news; leadership blindsided by sudden UAT delays.
* **Level 3 (15 pts) — Open Escalation & Blame Warfare:** Hostile governance meetings; business and vendors trading blame.
  * *Hover Criteria:* Formal contractual disputes threatened; stakeholders refusing to attend UAT sign-off.

---
---

## MODE 2: PRODUCT HEALTH ASSESSMENT (`DGRF-Product / PrdModule`)

### PART 1: STRATEGIC PRODUCT GOVERNANCE (`PrdGov` — 0 to 100 pts)
*(Constant across all 3 Product Phases: **Discovery & 0-to-1**, **PMF & Retention**, and **Scale & Expansion**)*

#### G1: Strategic Vision & Executive Alignment (Max: 25 pts)
* **Level 0 (0 pts) — Unified Outcome OKRs:** Unified outcome OKRs; executive buy-in for discovery pivots.
  * *Hover Criteria:* Company North Star Metric connects directly to daily squad sprint deliverables.
* **Level 1 (8 pts) — Clear Strategy with Minor Friction:** Clear strategy; quarterly roadmap reviews with minor friction.
  * *Hover Criteria:* Roadmap balanced between strategic customer outcomes and stakeholder inputs.
* **Level 2 (16 pts) — Feature-Output Mandates from Sales:** Feature-output mandates from executive sales; conflicting priorities.
  * *Hover Criteria:* Roadmap is a Gantt chart of bespoke sales promises; discovery deprioritized.
* **Level 3 (25 pts) — HiPPO-Driven Roadmap:** HiPPO-driven roadmap (Highest Paid Person's Opinion); zero discovery leeway.
  * *Hover Criteria:* 100% of backlog dictated top-down by executive decree; zero user validation.

#### G2: Dynamic Capital & Resource Allocation (Max: 20 pts)
* **Level 0 (0 pts) — Venture-Style Metered Funding:** Venture-style metered funding based on traction milestones.
  * *Hover Criteria:* Capital released in tranches upon proving retention and willingness-to-pay.
* **Level 1 (7 pts) — Semi-Annual Outcome Adjustments:** Semi-annual outcome-based budget adjustments.
  * *Hover Criteria:* Underperforming features descoped; capacity shifted to proven growth vectors.
* **Level 2 (13 pts) — Rigid Annual Capex Budgeting:** Rigid annual Capex budgeting; cannot pivot resources to winning bets.
  * *Hover Criteria:* Squads locked into fixed annual budgets regardless of customer adoption metrics.
* **Level 3 (20 pts) — Sunk-Cost Fallacy Funding:** Sunk-cost fallacy funding; zombie initiatives starve high-growth bets.
  * *Hover Criteria:* Failed initiatives receive ongoing budget simply because millions were already invested.

#### G3: Discovery Autonomy & Product Trio Authority (Max: 20 pts)
* **Level 0 (0 pts) — Empowered Product Trio (PM, Design, Tech):** Empowered Product Trio owns problem-solving and discovery experiments.
  * *Hover Criteria:* Squad decides *what* to build to hit outcome KPIs without committee micromanagement.
* **Level 1 (7 pts) — Guided Autonomy with Guardrails:** Squads validate solutions within defined strategic themes.
  * *Hover Criteria:* Leadership sets quarterly problem themes; squads run autonomous discovery sprints.
* **Level 2 (14 pts) — Feature Factory / Ticket-Takers:** PM acts as backlog scribe; engineering executes pre-specified PRDs.
  * *Hover Criteria:* Solutions handed down by executives; Product Trio banned from changing scope.
* **Level 3 (20 pts) — Command-and-Control Micromanagement:** Every UI copy, flow, and experiment requires VP-level sign-off.
  * *Hover Criteria:* Zero empowerment; product team operates purely as an internal agency.

#### G4: Technical Debt & Architectural Capacity (Max: 20 pts)
* **Level 0 (0 pts) — Protected 20% Architecture & Refactoring Quota:** Dedicated sprint capacity keeps platform modular and deployment fast.
  * *Hover Criteria:* Continuous refactoring prevents tech debt accumulation; zero architectural veto over speed.
* **Level 1 (7 pts) — Scheduled Quarterly Tech Health Sprints:** Tech debt addressed periodically via dedicated hardening sprints.
  * *Hover Criteria:* Core architecture stable; minor refactoring prioritized alongside feature work.
* **Level 2 (14 pts) — Feature Pressure Crowding Out Maintenance:** Product velocity degrading due to deferred infrastructure upgrades.
  * *Hover Criteria:* Every sprint 100% feature-packed; engineers forced to apply brittle workarounds.
* **Level 3 (20 pts) — Architectural Bankruptcy:** Legacy monolith prevents basic A/B testing or rapid feature releases.
  * *Hover Criteria:* Simple UI changes take months due to tightly coupled legacy backend dependencies.

#### G5: Regulatory, Privacy & Platform Compliance (Max: 15 pts)
* **Level 0 (0 pts) — Privacy & Compliance by Design:** Automated GDPR/SOC2/AI compliance embedded into CI/CD pipelines.
  * *Hover Criteria:* Security and legal act as proactive enablers with pre-approved guardrails.
* **Level 1 (5 pts) — Standard Pre-Release Legal Review:** Clear compliance checklist integrated into definition of done.
  * *Hover Criteria:* Data privacy and security reviews occur smoothly prior to major launches.
* **Level 2 (10 pts) — Late-Stage Legal / Security Bottlenecks:** Compliance treated as an afterthought, causing last-minute launch freezes.
  * *Hover Criteria:* Features built without legal input get blocked days before public release.
* **Level 3 (15 pts) — Unmitigated Regulatory / Data Exposure:** Active violations of privacy, platform terms, or AI governance rules.
  * *Hover Criteria:* Customer PII exposed or unconsented data scraping creating existential legal risk.

---

### PART 2: OPERATIONAL TRACTION & FLOW (`PrdDel` — 0 to 100 pts)
*(Dynamically switches based on the active Product Lifecycle Phase)*

#### PHASE 1: DISCOVERY & 0-TO-1 VALIDATION

##### P1: Customer Discovery Velocity & Evidence Base (Max: 25 pts)
* **Level 0 (0 pts) — Continuous Weekly Customer Discovery:** >5 user discovery sessions/week with structured insight synthesis.
  * *Hover Criteria:* Product Trio speaks directly with target users weekly; insights logged in shared repository.
* **Level 1 (8 pts) — Bi-Weekly Structured Interviews:** Regular bi-weekly interviews; feedback directly shapes prototypes.
  * *Hover Criteria:* Consistent user feedback loop informs sprint priorities before engineering begins.
* **Level 2 (16 pts) — Sporadic Post-Build Feedback:** Sporadic ad-hoc interviews; validation happens only after code is built.
  * *Hover Criteria:* Discovery treated as a one-off kickoff event rather than an ongoing habit.
* **Level 3 (25 pts) — Zero Customer Contact (Echo Chamber):** Zero customer contact; product built strictly on internal assumptions.
  * *Hover Criteria:* Team builds for months in isolation without ever observing a real target user.

##### P2: Experiment Cycle & Pivot Latency (Max: 20 pts)
* **Level 0 (0 pts) — Sub-Week Rapid Experimentation:** <1 week from prototype hypothesis to validated test result.
  * *Hover Criteria:* Fake-door tests, concierge MVPs, and clickable prototypes tested in days.
* **Level 1 (7 pts) — Two-Week Validation Sprints:** 2-week validation cycles matching agile sprint cadence.
  * *Hover Criteria:* Clear hypothesis cards with explicit pass/fail kill criteria tested every sprint.
* **Level 2 (13 pts) — Multi-Week Validation Lag:** 4–6 week delays to test simple concept validations.
  * *Hover Criteria:* Heavy bureaucracy or engineering overhead slows down basic user testing.
* **Level 3 (20 pts) — Locked Multi-Month Build (No Pivots):** Inability to pivot; teams locked into multi-month build without checkpoints.
  * *Hover Criteria:* Waterfall delivery disguised as agile; invalidated ideas still shipped to production.

##### P3: Problem-Solution Fit Signal (Max: 20 pts)
* **Level 0 (0 pts) — Strong Organic Pull & Urgency:** Strong pull; pilot users actively demand early access and express urgency.
  * *Hover Criteria:* Design partners commit time, data, or letters of intent before full build.
* **Level 1 (7 pts) — Confirmed Pain Point & Moderate Pull:** Identifiable pain point confirmed; moderate user enthusiasm.
  * *Hover Criteria:* Users validate the workflow problem and actively engage in prototype sessions.
* **Level 2 (14 pts) — Luke-Warm "Nice-to-Have" Interest:** Users express conceptual interest ("cool idea") but fail to re-engage.
  * *Hover Criteria:* High polite praise in interviews, zero behavioral commitment or follow-through.
* **Level 3 (20 pts) — Total Market Apathy:** Users do not recognize the problem being solved; zero pull.
  * *Hover Criteria:* Solution in search of a problem; target users ignore outreach and prototypes.

##### P4: Prototype Fidelity & Technical Waste (Max: 20 pts)
* **Level 0 (0 pts) — Zero-Code / Low-Fidelity Smoke Tests:** Low-code / Figma / clickable smoke tests used before production engineering.
  * *Hover Criteria:* Riskiest value and usability assumptions invalidated cheaply without backend code.
* **Level 1 (7 pts) — Lightweight Throwaway Prototypes:** Lightweight functional prototypes built strictly for risky assumptions.
  * *Hover Criteria:* Engineering writes minimal disposable spike code to test technical/user feasibility.
* **Level 2 (14 pts) — Over-Engineered Unvalidated Builds:** Over-architected full-stack builds for unvalidated hypotheses.
  * *Hover Criteria:* Weeks spent on authentication, billing, and scaling before proving core user value.
* **Level 3 (20 pts) — Premature Enterprise Infrastructure:** Enterprise infrastructure built before acquiring a single validated user.
  * *Hover Criteria:* Full microservices and compliance hardening built on pure guesswork.

##### P5: Team Validation Alignment (Max: 15 pts)
* **Level 0 (0 pts) — Unified Trio Hypothesis Clarity:** Unified Product Trio clarity on what constitutes a successful test.
  * *Hover Criteria:* PM, Designer, and Tech Lead co-create experiments and review user recordings together.
* **Level 1 (5 pts) — Minor Metric Debates Resolved Quickly:** Minor debates on success metrics resolved quickly via empirical user tests.
  * *Hover Criteria:* Team relies on user behavior data rather than internal opinion to settle debates.
* **Level 2 (10 pts) — Cross-Functional Problem Disagreement:** Disagreement between Product, Design, and Tech on what problem to solve.
  * *Hover Criteria:* Engineers build backend infrastructure while PM and Design are still debating scope.
* **Level 3 (15 pts) — Siloed Hand-Off Execution:** Siloed teams; engineering builds in the dark while product guesses scope.
  * *Hover Criteria:* Zero shared discovery; engineers never see user feedback or understand the "why".

---

#### PHASE 2: PRODUCT-MARKET FIT (PMF) & RETENTION

##### P1: Cohort Retention & Churn Dynamics (Max: 25 pts)
* **Level 0 (0 pts) — Flattening / Smiling Retention Curve:** Flattening or smiling cohort retention curve; net negative revenue churn.
  * *Hover Criteria:* Retained users stabilize above benchmark and expand usage organically over time.
* **Level 1 (8 pts) — Stable Benchmark Retention:** Stable retention meeting B2B/B2C SaaS category benchmarks.
  * *Hover Criteria:* Churn is predictable, understood, and actively improving across newer cohorts.
* **Level 2 (16 pts) — Leaky Bucket (Downward Slope):** Downward-sloping retention; high top-of-funnel acquisition masking churn.
  * *Hover Criteria:* Users try the product once and steadily abandon it over weeks 2–8.
* **Level 3 (25 pts) — Catastrophic Drop-Off:** Immediate abandonment; >5% monthly logo churn; severe drop after Day 7.
  * *Hover Criteria:* Cohort curves drop toward zero; pouring marketing spend into a broken bucket.

##### P2: Core Funnel Activation Rate (Max: 20 pts)
* **Level 0 (0 pts) — Rapid Time-to-Value (>60% Activation):** >60% onboarding completion to "Aha!" moment within first session.
  * *Hover Criteria:* Self-serve onboarding guides users effortlessly to core value in minutes.
* **Level 1 (7 pts) — Healthy Self-Serve Activation:** Industry-standard activation rate; onboarding friction minimal.
  * *Hover Criteria:* Majority of qualified signups complete setup and execute core workflow.
* **Level 2 (13 pts) — Steep Onboarding Drop-Offs:** Steep funnel drop-offs requiring manual sales or CS hand-holding.
  * *Hover Criteria:* Users get stuck during setup/integration and churn before experiencing core value.
* **Level 3 (20 pts) — Broken Activation Funnel (<15%):** Broken onboarding; <15% of signups ever reach core product value.
  * *Hover Criteria:* Complex configuration or UX confusion blocks almost all new users at the door.

##### P3: Value Stickiness & Engagement Depth (Max: 20 pts)
* **Level 0 (0 pts) — Indispensable Daily/Weekly Habit:** DAU/WAU ratio >50%; product embedded into core daily workflow.
  * *Hover Criteria:* Users rely on the product to do their job; high switching costs due to workflow depth.
* **Level 1 (7 pts) — Consistent Recurring Utility:** Consistent weekly or monthly utility aligned with natural use frequency.
  * *Hover Criteria:* Active core user base logs in reliably to complete high-value tasks.
* **Level 2 (14 pts) — Shelfware Tendency:** Low engagement; users log in once or twice a month at most.
  * *Hover Criteria:* Product used only for peripheral reporting; easily cut during budget reviews.
* **Level 3 (20 pts) — Ghost Product:** Near-zero active usage; customers forget they hold accounts or licenses.
  * *Hover Criteria:* Paid seats sit completely idle; renewal churn is guaranteed.

##### P4: Feature Usage Concentration vs. Bloat (Max: 20 pts)
* **Level 0 (0 pts) — Focused Core Value Adoption:** 80% of active users utilize the top 3 core features; ruthless simplification.
  * *Hover Criteria:* Product experience is crisp, focused, and continuously pruned of unused clutter.
* **Level 1 (7 pts) — Balanced Feature Adoption:** Healthy adoption across primary workflows with scheduled deprecation of dead code.
  * *Hover Criteria:* New features demonstrably lift core retention metrics.
* **Level 2 (14 pts) — Cluttered UI & One-Off Customizations:** Cluttered UI; bespoke features built to appease single demanding prospects.
  * *Hover Criteria:* Navigation bloated with niche toggles; core workflow obscured by edge cases.
* **Level 3 (20 pts) — Massive Feature Sprawl (>70% Unused):** >70% of shipped features rarely or never touched by active users.
  * *Hover Criteria:* High maintenance burden for dead features; UX complexity actively hurts onboarding.

##### P5: User Friction & Organic Referral (Max: 15 pts)
* **Level 0 (0 pts) — High Advocacy & Organic Word-of-Mouth:** High NPS (>60); strong organic user-to-user referral loops.
  * *Hover Criteria:* Users spontaneously recommend the product and express strong disappointment if it disappeared.
* **Level 1 (5 pts) — Healthy CSAT & Low Support Load:** Positive customer satisfaction; standard, manageable support ticket volume.
  * *Hover Criteria:* Users navigate workflows independently with minimal friction.
* **Level 2 (10 pts) — Chronic Usability & Bug Tickets:** High volume of repetitive support tickets regarding UX confusion and bugs.
  * *Hover Criteria:* CS team overwhelmed answering "how do I..." questions for basic features.
* **Level 3 (15 pts) — Hostile User Sentiment:** Frustrated user base; customers actively evaluating and migrating to competitors.
  * *Hover Criteria:* Public complaints, angry escalation emails, and high contraction requests.

---

#### PHASE 3: SCALE & EXPANSION

##### P1: Unit Economics & Capital Efficiency — LTV/CAC (Max: 25 pts)
* **Level 0 (0 pts) — Highly Efficient Growth (LTV/CAC > 3.5):** LTV/CAC > 3.5; CAC payback period < 12 months.
  * *Hover Criteria:* Strong gross margins (>75%) and net dollar retention >110% fuel profitable scale.
* **Level 1 (8 pts) — Sustainable Unit Economics (LTV/CAC 2.5–3.0):** Healthy LTV/CAC ratio (2.5–3.0) with predictable payback timeline.
  * *Hover Criteria:* Customer acquisition and expansion economics validated across primary channels.
* **Level 2 (16 pts) — Margin Compression (LTV/CAC < 1.5):** Rising acquisition costs eating gross margin; payback > 24 months.
  * *Hover Criteria:* Paid channels saturating; heavy discounting required to close enterprise deals.
* **Level 3 (25 pts) — Negative Unit Economics:** Business loses money on every incremental customer acquired and served.
  * *Hover Criteria:* High cloud/support COGS plus churn means scaling accelerates cash burn toward insolvency.

##### P2: Cycle Time from Discovery to Value Release (Max: 20 pts)
* **Level 0 (0 pts) — Continuous Deployment (<2 Weeks):** Idea to production telemetry in <2 weeks via automated CI/CD.
  * *Hover Criteria:* Feature flags, trunk-based development, and automated tests enable daily safe deploys.
* **Level 1 (7 pts) — Predictable Bi-Weekly Releases:** Reliable bi-weekly production releases with post-launch telemetry.
  * *Hover Criteria:* Smooth release train; squads ship incrementally without deployment drama.
* **Level 2 (13 pts) — Multi-Month Release Bottlenecks:** 2–3 month release cycles slowed by manual QA and staging freezes.
  * *Hover Criteria:* Batch releases create integration merge hell and slow market feedback.
* **Level 3 (20 pts) — Feature Factory Stalemate (>6 Months):** Releases take >6 months with high rollback rates and deployment panic.
  * *Hover Criteria:* Big-bang releases require weekend war rooms and frequently break production.

##### P3: Telemetry & Quantitative Observability (Max: 20 pts)
* **Level 0 (0 pts) — End-to-End Revenue & Funnel Telemetry:** Full behavioral event tracking tied directly to cohort and revenue OKRs.
  * *Hover Criteria:* Every squad tracks live funnel conversion, feature adoption, and error budgets in real time.
* **Level 1 (7 pts) — Standard Funnel & Operational Logs:** Core product funnels and infrastructure logs monitored reliably.
  * *Hover Criteria:* PMs and engineers can query user behavior without waiting on data engineering tickets.
* **Level 2 (14 pts) — Analytics Blind Spots:** Incomplete tracking; product decisions rely heavily on anecdotal sales claims.
  * *Hover Criteria:* Broken event schemas; team cannot accurately measure feature ROI or drop-off points.
* **Level 3 (20 pts) — Completely Blind Cockpit:** Zero behavioral telemetry; silent production outages discovered via angry users.
  * *Hover Criteria:* Flying completely blind; impossible to correlate code releases with user retention.

##### P4: Platform Scalability & Incident Drag (Max: 20 pts)
* **Level 0 (0 pts) — Elastic Auto-Scaling (99.99% Uptime):** Multi-tenant architecture scales effortlessly under load; zero manual toil.
  * *Hover Criteria:* Automated failover, low p99 latency, and minimal on-call page fatigue.
* **Level 1 (7 pts) — Manageable Scaling Capacity:** Occasional traffic spikes handled via planned sprint infrastructure upgrades.
  * *Hover Criteria:* System reliability meets enterprise SLAs with rare minor incidents.
* **Level 2 (14 pts) — Frequent Outages & Firefighting:** Recurring downtime during peak usage; engineers stuck in reactive support.
  * *Hover Criteria:* >30% of engineering capacity consumed patching production incidents and slow queries.
* **Level 3 (20 pts) — Architectural Collapse Under Load:** Database locks and cascading failures halt customer onboarding.
  * *Hover Criteria:* Enterprise clients threatening SLA breach penalties due to chronic platform instability.

##### P5: Team Flow & Cognitive Context Switching (Max: 15 pts)
* **Level 0 (0 pts) — Stream-Aligned Autonomous Squads:** Dedicated squads with clear domain boundaries and minimal dependencies.
  * *Hover Criteria:* Teams ship end-to-end value independently with high engineering satisfaction.
* **Level 1 (5 pts) — Coordinated Cross-Squad Dependencies:** Manageable dependencies resolved smoothly at lightweight sync gates.
  * *Hover Criteria:* Clear internal API contracts prevent teams from blocking one another.
* **Level 2 (10 pts) — Fragmented Multi-Account Focus:** Engineers split across 3+ competing product lines or custom client forks.
  * *Hover Criteria:* Heavy context-switching destroys deep work and doubles lead time.
* **Level 3 (15 pts) — Organizational Paralysis & Attrition:** Severe burnout, cross-team blame, and loss of principal engineers.
  * *Hover Criteria:* Adding more headcount slows delivery further due to communication overhead.

---

## NONLINEAR PENALTY FORMULAS (LOCKED)

1. **Project Mode:** `if (D1 === 25 && D2 >= 13) PrjGov = Math.min(100, rawPrjGov + 10)`
2. **Product — Discovery Phase:** `if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)`
3. **Product — PMF Phase:** `if (P1 === 25 && P2 >= 13) PrdDel = Math.min(100, rawPrdDel + 12)`
4. **Product — Scale Phase:** `if (P1 === 25 && P4 >= 14) PrdDel = Math.min(100, rawPrdDel + 12)`
