# DGRF PrdDel Phase 3: Scale & Expansion Rubric (P1–P5)

Applied during **Phase 3: Scale & Expansion** of Digital Product Health Assessment (`PrdDel` — 0 to 100 pts).

$$\text{rawPrdDel} = \sum_{k=1}^{5} P_k \in [0, 100]$$

### Locked Nonlinear Penalty Formula (Scale Phase)
```ts
if (P1 === 25 && P4 >= 14) {
  PrdDel = Math.min(100, rawPrdDel + 12);
}
```

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **P1** | Unit Economics & Capital Efficiency — LTV/CAC | 0, 8, 16, **25** | 25 |
| **P2** | Cycle Time from Discovery to Value Release | 0, 7, 13, **20** | 20 |
| **P3** | Telemetry & Quantitative Observability | 0, 7, 14, **20** | 20 |
| **P4** | Platform Scalability & Incident Drag | 0, 7, 14, **20** | 20 |
| **P5** | Team Flow & Cognitive Context Switching | 0, 5, 10, **15** | 15 |

---

## P1: Unit Economics & Capital Efficiency — LTV/CAC (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Highly Efficient Growth (LTV/CAC > 3.5) | LTV/CAC > 3.5; CAC payback period < 12 months. | Strong gross margins (>75%) and net dollar retention >110% fuel profitable scale. |
| **1** | **8** | Sustainable Unit Economics (LTV/CAC 2.5–3.0) | Healthy LTV/CAC ratio (2.5–3.0) with predictable payback timeline. | Customer acquisition and expansion economics validated across primary channels. |
| **2** | **16** | Margin Compression (LTV/CAC < 1.5) | Rising acquisition costs eating gross margin; payback > 24 months. | Paid channels saturating; heavy discounting required to close enterprise deals. |
| **3** | **25** | Negative Unit Economics | Business loses money on every incremental customer acquired and served. | High cloud/support COGS plus churn means scaling accelerates cash burn toward insolvency. |

## P2: Cycle Time from Discovery to Value Release (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Continuous Deployment (<2 Weeks) | Idea to production telemetry in <2 weeks via automated CI/CD. | Feature flags, trunk-based development, and automated tests enable daily safe deploys. |
| **1** | **7** | Predictable Bi-Weekly Releases | Reliable bi-weekly production releases with post-launch telemetry. | Smooth release train; squads ship incrementally without deployment drama. |
| **2** | **13** | Multi-Month Release Bottlenecks | 2–3 month release cycles slowed by manual QA and staging freezes. | Batch releases create integration merge hell and slow market feedback. |
| **3** | **20** | Feature Factory Stalemate (>6 Months) | Releases take >6 months with high rollback rates and deployment panic. | Big-bang releases require weekend war rooms and frequently break production. |

## P3: Telemetry & Quantitative Observability (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | End-to-End Revenue & Funnel Telemetry | Full behavioral event tracking tied directly to cohort and revenue OKRs. | Every squad tracks live funnel conversion, feature adoption, and error budgets in real time. |
| **1** | **7** | Standard Funnel & Operational Logs | Core product funnels and infrastructure logs monitored reliably. | PMs and engineers can query user behavior without waiting on data engineering tickets. |
| **2** | **14** | Analytics Blind Spots | Incomplete tracking; product decisions rely heavily on anecdotal sales claims. | Broken event schemas; team cannot accurately measure feature ROI or drop-off points. |
| **3** | **20** | Completely Blind Cockpit | Zero behavioral telemetry; silent production outages discovered via angry users. | Flying completely blind; impossible to correlate code releases with user retention. |

## P4: Platform Scalability & Incident Drag (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Elastic Auto-Scaling (99.99% Uptime) | Multi-tenant architecture scales effortlessly under load; zero manual toil. | Automated failover, low p99 latency, and minimal on-call page fatigue. |
| **1** | **7** | Manageable Scaling Capacity | Occasional traffic spikes handled via planned sprint infrastructure upgrades. | System reliability meets enterprise SLAs with rare minor incidents. |
| **2** | **14** | Frequent Outages & Firefighting | Recurring downtime during peak usage; engineers stuck in reactive support. | >30% of engineering capacity consumed patching production incidents and slow queries. |
| **3** | **20** | Architectural Collapse Under Load | Database locks and cascading failures halt customer onboarding. | Enterprise clients threatening SLA breach penalties due to chronic platform instability. |

## P5: Team Flow & Cognitive Context Switching (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Stream-Aligned Autonomous Squads | Dedicated squads with clear domain boundaries and minimal dependencies. | Teams ship end-to-end value independently with high engineering satisfaction. |
| **1** | **5** | Coordinated Cross-Squad Dependencies | Manageable dependencies resolved smoothly at lightweight sync gates. | Clear internal API contracts prevent teams from blocking one another. |
| **2** | **10** | Fragmented Multi-Account Focus | Engineers split across 3+ competing product lines or custom client forks. | Heavy context-switching destroys deep work and doubles lead time. |
| **3** | **15** | Organizational Paralysis & Attrition | Severe burnout, cross-team blame, and loss of principal engineers. | Adding more headcount slows delivery further due to communication overhead. |
