# DGRF PrdDel Phase 2: Product-Market Fit (PMF) & Retention Rubric (P1–P5)

Applied during **Phase 2: Product-Market Fit (PMF) & Retention** of Digital Product Health Assessment (`PrdDel` — 0 to 100 pts).

$$\text{rawPrdDel} = \sum_{k=1}^{5} P_k \in [0, 100]$$

### Locked Nonlinear Penalty Formula (PMF Phase)
```ts
if (P1 === 25 && P2 >= 13) {
  PrdDel = Math.min(100, rawPrdDel + 12);
}
```

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **P1** | Cohort Retention & Churn Dynamics | 0, 8, 16, **25** | 25 |
| **P2** | Core Funnel Activation Rate | 0, 7, 13, **20** | 20 |
| **P3** | Value Stickiness & Engagement Depth | 0, 7, 14, **20** | 20 |
| **P4** | Feature Usage Concentration vs. Bloat | 0, 7, 14, **20** | 20 |
| **P5** | User Friction & Organic Referral | 0, 5, 10, **15** | 15 |

---

## P1: Cohort Retention & Churn Dynamics (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Flattening / Smiling Retention Curve | Flattening or smiling cohort retention curve; net negative revenue churn. | Retained users stabilize above benchmark and expand usage organically over time. |
| **1** | **8** | Stable Benchmark Retention | Stable retention meeting B2B/B2C SaaS category benchmarks. | Churn is predictable, understood, and actively improving across newer cohorts. |
| **2** | **16** | Leaky Bucket (Downward Slope) | Downward-sloping retention; high top-of-funnel acquisition masking churn. | Users try the product once and steadily abandon it over weeks 2–8. |
| **3** | **25** | Catastrophic Drop-Off | Immediate abandonment; >5% monthly logo churn; severe drop after Day 7. | Cohort curves drop toward zero; pouring marketing spend into a broken bucket. |

## P2: Core Funnel Activation Rate (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Rapid Time-to-Value (>60% Activation) | >60% onboarding completion to "Aha!" moment within first session. | Self-serve onboarding guides users effortlessly to core value in minutes. |
| **1** | **7** | Healthy Self-Serve Activation | Industry-standard activation rate; onboarding friction minimal. | Majority of qualified signups complete setup and execute core workflow. |
| **2** | **13** | Steep Onboarding Drop-Offs | Steep funnel drop-offs requiring manual sales or CS hand-holding. | Users get stuck during setup/integration and churn before experiencing core value. |
| **3** | **20** | Broken Activation Funnel (<15%) | Broken onboarding; <15% of signups ever reach core product value. | Complex configuration or UX confusion blocks almost all new users at the door. |

## P3: Value Stickiness & Engagement Depth (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Indispensable Daily/Weekly Habit | DAU/WAU ratio >50%; product embedded into core daily workflow. | Users rely on the product to do their job; high switching costs due to workflow depth. |
| **1** | **7** | Consistent Recurring Utility | Consistent weekly or monthly utility aligned with natural use frequency. | Active core user base logs in reliably to complete high-value tasks. |
| **2** | **14** | Shelfware Tendency | Low engagement; users log in once or twice a month at most. | Product used only for peripheral reporting; easily cut during budget reviews. |
| **3** | **20** | Ghost Product | Near-zero active usage; customers forget they hold accounts or licenses. | Paid seats sit completely idle; renewal churn is guaranteed. |

## P4: Feature Usage Concentration vs. Bloat (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Focused Core Value Adoption | 80% of active users utilize the top 3 core features; ruthless simplification. | Product experience is crisp, focused, and continuously pruned of unused clutter. |
| **1** | **7** | Balanced Feature Adoption | Healthy adoption across primary workflows with scheduled deprecation of dead code. | New features demonstrably lift core retention metrics. |
| **2** | **14** | Cluttered UI & One-Off Customizations | Cluttered UI; bespoke features built to appease single demanding prospects. | Navigation bloated with niche toggles; core workflow obscured by edge cases. |
| **3** | **20** | Massive Feature Sprawl (>70% Unused) | >70% of shipped features rarely or never touched by active users. | High maintenance burden for dead features; UX complexity actively hurts onboarding. |

## P5: User Friction & Organic Referral (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | High Advocacy & Organic Word-of-Mouth | High NPS (>60); strong organic user-to-user referral loops. | Users spontaneously recommend the product and express strong disappointment if it disappeared. |
| **1** | **5** | Healthy CSAT & Low Support Load | Positive customer satisfaction; standard, manageable support ticket volume. | Users navigate workflows independently with minimal friction. |
| **2** | **10** | Chronic Usability & Bug Tickets | High volume of repetitive support tickets regarding UX confusion and bugs. | CS team overwhelmed answering "how do I..." questions for basic features. |
| **3** | **15** | Hostile User Sentiment | Frustrated user base; customers actively evaluating and migrating to competitors. | Public complaints, angry escalation emails, and high contraction requests. |
