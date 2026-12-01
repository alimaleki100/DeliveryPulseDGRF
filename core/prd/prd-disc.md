# DGRF PrdDel Phase 1: Discovery & 0-to-1 Validation Rubric (P1–P5)

Applied during **Phase 1: Discovery & 0-to-1 Validation** of Digital Product Health Assessment (`PrdDel` — 0 to 100 pts).

$$\text{rawPrdDel} = \sum_{k=1}^{5} P_k \in [0, 100]$$

### Locked Nonlinear Penalty Formula (Discovery Phase)
```ts
if (P1 === 25 && P4 >= 14) {
  PrdDel = Math.min(100, rawPrdDel + 12);
}
```

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **P1** | Customer Discovery Velocity & Evidence Base | 0, 8, 16, **25** | 25 |
| **P2** | Experiment Cycle & Pivot Latency | 0, 7, 13, **20** | 20 |
| **P3** | Problem-Solution Fit Signal | 0, 7, 14, **20** | 20 |
| **P4** | Prototype Fidelity & Technical Waste | 0, 7, 14, **20** | 20 |
| **P5** | Team Validation Alignment | 0, 5, 10, **15** | 15 |

---

## P1: Customer Discovery Velocity & Evidence Base (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Continuous Weekly Customer Discovery | >5 user discovery sessions/week with structured insight synthesis. | Product Trio speaks directly with target users weekly; insights logged in shared repository. |
| **1** | **8** | Bi-Weekly Structured Interviews | Regular bi-weekly interviews; feedback directly shapes prototypes. | Consistent user feedback loop informs sprint priorities before engineering begins. |
| **2** | **16** | Sporadic Post-Build Feedback | Sporadic ad-hoc interviews; validation happens only after code is built. | Discovery treated as a one-off kickoff event rather than an ongoing habit. |
| **3** | **25** | Zero Customer Contact (Echo Chamber) | Zero customer contact; product built strictly on internal assumptions. | Team builds for months in isolation without ever observing a real target user. |

## P2: Experiment Cycle & Pivot Latency (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Sub-Week Rapid Experimentation | <1 week from prototype hypothesis to validated test result. | Fake-door tests, concierge MVPs, and clickable prototypes tested in days. |
| **1** | **7** | Two-Week Validation Sprints | 2-week validation cycles matching agile sprint cadence. | Clear hypothesis cards with explicit pass/fail kill criteria tested every sprint. |
| **2** | **13** | Multi-Week Validation Lag | 4–6 week delays to test simple concept validations. | Heavy bureaucracy or engineering overhead slows down basic user testing. |
| **3** | **20** | Locked Multi-Month Build (No Pivots) | Inability to pivot; teams locked into multi-month build without checkpoints. | Waterfall delivery disguised as agile; invalidated ideas still shipped to production. |

## P3: Problem-Solution Fit Signal (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Strong Organic Pull & Urgency | Strong pull; pilot users actively demand early access and express urgency. | Design partners commit time, data, or letters of intent before full build. |
| **1** | **7** | Confirmed Pain Point & Moderate Pull | Identifiable pain point confirmed; moderate user enthusiasm. | Users validate the workflow problem and actively engage in prototype sessions. |
| **2** | **14** | Luke-Warm "Nice-to-Have" Interest | Users express conceptual interest ("cool idea") but fail to re-engage. | High polite praise in interviews, zero behavioral commitment or follow-through. |
| **3** | **20** | Total Market Apathy | Users do not recognize the problem being solved; zero pull. | Solution in search of a problem; target users ignore outreach and prototypes. |

## P4: Prototype Fidelity & Technical Waste (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Zero-Code / Low-Fidelity Smoke Tests | Low-code / Figma / clickable smoke tests used before production engineering. | Riskiest value and usability assumptions invalidated cheaply without backend code. |
| **1** | **7** | Lightweight Throwaway Prototypes | Lightweight functional prototypes built strictly for risky assumptions. | Engineering writes minimal disposable spike code to test technical/user feasibility. |
| **2** | **14** | Over-Engineered Unvalidated Builds | Over-architected full-stack builds for unvalidated hypotheses. | Weeks spent on authentication, billing, and scaling before proving core user value. |
| **3** | **20** | Premature Enterprise Infrastructure | Enterprise infrastructure built before acquiring a single validated user. | Full microservices and compliance hardening built on pure guesswork. |

## P5: Team Validation Alignment (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Unified Trio Hypothesis Clarity | Unified Product Trio clarity on what constitutes a successful test. | PM, Designer, and Tech Lead co-create experiments and review user recordings together. |
| **1** | **5** | Minor Metric Debates Resolved Quickly | Minor debates on success metrics resolved quickly via empirical user tests. | Team relies on user behavior data rather than internal opinion to settle debates. |
| **2** | **10** | Cross-Functional Problem Disagreement | Disagreement between Product, Design, and Tech on what problem to solve. | Engineers build backend infrastructure while PM and Design are still debating scope. |
| **3** | **15** | Siloed Hand-Off Execution | Siloed teams; engineering builds in the dark while product guesses scope. | Zero shared discovery; engineers never see user feedback or understand the "why". |
