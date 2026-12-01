# DGRF PrjDel Pre-Flight: Scoping Readiness Rubric (O1–O5)

The **Pre-Flight Scoping (`PrjPreFlight`)** vector (0–100 pts) evaluates **readiness & realism before capital commit** during Phase 1 of Enterprise Project Health Assessment.

$$\text{PrjDel}_{\text{preflight}} = \sum_{j=1}^{5} O_j \in [0, 100]$$

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **O1** | Schedule Realism & Critical Path Feasibility | 0, 8, 16, **25** | 25 |
| **O2** | Budget & Resource Estimation Integrity | 0, 7, 13, **20** | 20 |
| **O3** | Quality & Test Environment Readiness | 0, 7, 14, **20** | 20 |
| **O4** | Team Allocation & Skill Readiness | 0, 7, 14, **20** | 20 |
| **O5** | Stakeholder & Operational Readiness Alignment | 0, 5, 10, **15** | 15 |

---

## O1: Schedule Realism & Critical Path Feasibility (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Bottom-Up Validated Schedule | Engineering-led bottom-up estimates with validated critical path. | Task durations validated by delivery leads with explicit dependency buffers. |
| **1** | **8** | Slight Compression (<10%) | Achievable target date with minor parallel-track assumptions. | Timeline tight but feasible if key external dependencies deliver on schedule. |
| **2** | **16** | Top-Down Arbitrary Deadline | Management-imposed date disconnected from WBS effort. | Go-live date announced publicly before technical architecture or effort sizing completed. |
| **3** | **25** | Fantasy / Hard-Coded Mandate | Physically impossible timeline ignoring mandatory regulatory/vendor lead times. | Required vendor/security approvals exceed total project calendar duration. |

## O2: Budget & Resource Estimation Integrity (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Fully Costed TCO & Licensing | Complete CapEx/OpEx model including environments, licenses, and hypercare. | All third-party licensing, cloud infra, and post-launch support costs funded upfront. |
| **1** | **7** | Core Build Costed; Minor Gaps | Core build funded; minor operational/training costs still being finalized. | 90%+ of delivery cost locked; minor change-management budget pending sign-off. |
| **2** | **13** | Under-Scoped Integration / Data Migration | Data cleansing and legacy migration effort severely underestimated. | Budget covers software licenses but ignores complex historical data migration. |
| **3** | **20** | Order-of-Magnitude Guesswork | Rough ballpark figure locked as fixed budget without discovery. | No bottom-up resource plan; funding will run out before UAT begins. |

## O3: Quality & Test Environment Readiness (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Dedicated Staging & Test Data Ready | Isolated QA/UAT environments and anonymized test data provisioned. | Automated test harness and representative production-like datasets ready before Sprint 1. |
| **1** | **7** | Environment Provisioning Scheduled | Environments scoped and scheduled prior to integration phase. | Cloud/sandbox environments ordered with clear SLA before build completes. |
| **2** | **14** | Shared / Contended Test Environments | Multiple projects sharing single unstable QA environment. | No dedicated UAT sandbox; testing blocked by other teams' releases. |
| **3** | **20** | No Non-Prod Environment | Zero staging environment; testing planned directly in production. | Third-party vendor APIs lack sandbox access; high risk of corrupted live data. |

## O4: Team Allocation & Skill Readiness (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Dedicated Cross-Functional Squad | Dedicated, onboarded team with proven domain and stack experience. | Key architects, engineers, and BAs 100% allocated with zero split-project duties. |
| **1** | **7** | Core Leads Onboarded; Hiring Minor Roles | Tech leads in place; 1–2 standard roles in final onboarding. | Critical path skills secured; minor capacity ramp-up planned in first 2 weeks. |
| **2** | **14** | Fractional / Matrixed Allocation | Key specialists split across 3+ concurrent operational initiatives. | Lead architect only available 20% time; constant context-switching delays design. |
| **3** | **20** | Unstaffed / Missing Core Expertise | Critical niche skills unstaffed; reliance on unvetted contractors. | Nobody on team has prior experience with the target core platform or ERP module. |

## O5: Stakeholder & Operational Readiness Alignment (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Unified Business & IT Sign-Off | Business owners, IT ops, and security aligned on charter and KPIs. | Receiving operations team has signed off on handover criteria and training plan. |
| **1** | **5** | Aligned Leadership; End-Users Pending | Department heads aligned; operational end-user onboarding scheduled. | Sponsorship strong; business unit champions identified for UAT phase. |
| **2** | **10** | Friction Between Business & IT | Disagreement between business unit and IT over target workflow. | Business expects custom build while IT mandates out-of-the-box COTS configuration. |
| **3** | **15** | Active Business Resistance | End-user departments actively opposing the new system rollout. | Operational teams refuse to assign SMEs for requirements or UAT validation. |
