# DGRF PrjDel Live: In-Flight Delivery Telemetry Rubric (O1–O5)

The **In-Flight / Live Delivery (`PrjLive`)** vector (0–100 pts) evaluates **observed execution telemetry** during Phase 2 of Enterprise Project Health Assessment.

$$\text{PrjDel}_{\text{live}} = \sum_{j=1}^{5} O_j \in [0, 100]$$

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **O1** | Schedule Drift & Critical Path Delay | 0, 8, 16, **25** | 25 |
| **O2** | Budget Burn Velocity vs. Earned Value | 0, 7, 13, **20** | 20 |
| **O3** | Defect Density & Unplanned Regression | 0, 7, 14, **20** | 20 |
| **O4** | Team Cognitive Load & Key-Person Risk | 0, 7, 14, **20** | 20 |
| **O5** | Stakeholder Misalignment & Friction | 0, 5, 10, **15** | 15 |

---

## O1: Schedule Drift & Critical Path Delay (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | On Schedule (SPI >= 0.95) | Milestones hitting baseline dates with healthy critical path float. | Schedule Performance Index >= 0.95; zero critical path milestone slippage. |
| **1** | **8** | Minor Micro-Slips (<10%) | Minor task delays absorbed without impacting final go-live date. | Non-critical tasks delayed 1–2 weeks; recovery plan active within current sprint. |
| **2** | **16** | Critical Path Slipping (10–25%) | Key integration milestones slipping; go-live date at high risk. | SPI between 0.75 and 0.89; sequential bottlenecks pushing UAT start date. |
| **3** | **25** | Runaway Schedule Delay (>25%) | Severe multi-month slippage; baseline dates no longer credible. | SPI < 0.75; repeated re-baselining without root-cause resolution. |

## O2: Budget Burn Velocity vs. Earned Value (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Optimal Cost Efficiency (CPI >= 0.95) | Burn rate strictly matches completed, verified deliverables. | Cost Performance Index >= 0.95; forecast at completion within approved budget. |
| **1** | **7** | Controlled Variance (CPI 0.85–0.94) | Slight overrun (<10%) explainable by approved scope/rate adjustments. | CPI 0.85–0.94; variance tracked and covered within contingency reserve. |
| **2** | **13** | Accelerating Burn (CPI 0.75–0.84) | High spend rate outpacing working software output. | CPI 0.75–0.84; burning >80% of budget while <55% of scope is verified. |
| **3** | **20** | Runaway Burn / Overrun (CPI < 0.75) | Severe budget depletion requiring emergency executive refinancing. | CPI < 0.75; funds will exhaust completely prior to system cutover. |

## O3: Defect Density & Unplanned Regression (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Low Defect Rate / Zero Blockers | Automated regression passing; zero open Severity-1/2 defects. | Defect escape rate minimal; fixes verified within 24 hours without side effects. |
| **1** | **7** | Manageable Defect Backlog | Normal QA bug discovery rate; triage keeping pace with build. | Bugs logged and closed steadily per sprint; zero architectural rework needed. |
| **2** | **14** | High Reopen & Regression Rate | Fixing one module breaks adjacent workflows; UAT stalled. | >25% of closed defects reopen; integration testing blocked by unstable builds. |
| **3** | **20** | Systemic Build Failure | Unstable codebase; critical data corruption or security flaws in UAT. | Showstopper defects accumulating faster than team can triage; cutover impossible. |

## O4: Team Cognitive Load & Key-Person Risk (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | High Psychological Safety & Sustainable Pace | Balanced workload, pair/code reviews, and zero single points of failure. | Overtime <5%; documentation current; no single engineer holds exclusive system knowledge. |
| **1** | **7** | Manageable Delivery Crunch | Temporary sprint crunch near milestones; team morale remains solid. | Occasional peak effort before demos, followed by recovery capacity. |
| **2** | **14** | Chronic Firefighting & Silos | Sustained overtime; heavy reliance on 1–2 "hero" architects. | Key lead working 60+ hrs/week; if one architect leaves, delivery halts. |
| **3** | **20** | Burnout & Attrition Crisis | Key engineers resigning mid-flight; institutional knowledge lost. | Active turnover on critical path roles; remaining team paralyzed by technical debt. |

## O5: Stakeholder Misalignment & Friction (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Transparent Cadence & High Trust | Regular sprint demos with constructive, rapid business feedback. | Business SMEs actively participate in demos and sign off on completed stories weekly. |
| **1** | **5** | Occasional Priority Friction | Minor debates over backlog order resolved in bi-weekly reviews. | Stakeholder expectations managed smoothly with transparent status reporting. |
| **2** | **10** | Status Distortion ("Watermelon" Reporting) | Green status reports masking red operational realities until late. | Mid-level leads filter bad news; leadership blindsided by sudden UAT delays. |
| **3** | **15** | Open Escalation & Blame Warfare | Hostile governance meetings; business and vendors trading blame. | Formal contractual disputes threatened; stakeholders refusing to attend UAT sign-off. |
