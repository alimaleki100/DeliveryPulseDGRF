# DGRF PrjGov: Structural Governance Rubric (D1–D5)

The **Structural Governance (`PrjGov`)** vector (0–100 pts) applies continuously to both Project Lifecycle Phases: **Pre-Flight Scoping (`PrjPreFlight`)** and **In-Flight / Live Delivery (`PrjLive`)**.

$$\text{rawPrjGov} = \sum_{i=1}^{5} D_i \in [0, 100]$$

### Locked Nonlinear Penalty Formula (Project Mode)
```ts
if (D1 === 25 && D2 >= 13) {
  PrjGov = Math.min(100, rawPrjGov + 10);
}
```

---

## Dimension Overview

| Code | Dimension | Levels (0 / 1 / 2 / 3) | Max Points |
| :--- | :--- | :---: | :---: |
| **D1** | Decision Authority & Executive Mandate | 0, 8, 16, **25** | 25 |
| **D2** | Delivery Commitment & Vendor / Internal SLA | 0, 7, 13, **20** | 20 |
| **D3** | Scope Governance & Baseline Integrity | 0, 7, 14, **20** | 20 |
| **D4** | Contingency & Reserve Governance | 0, 7, 14, **20** | 20 |
| **D5** | Architectural Complexity & Legacy Drag | 0, 5, 10, **15** | 15 |

---

## D1: Decision Authority & Executive Mandate (Max: 25 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Single Accountable Executive | Single empowered sponsor with full budget and scope authority. | One named executive owns P&L and scope trade-offs; zero committee bottlenecks. |
| **1** | **8** | Clear Sponsor with Friction Cadence | Clear sponsor, but cross-functional escalation is slow. | Sponsor exists, but cross-departmental dependencies take >2 weeks to resolve. |
| **2** | **16** | Steering Committee with Diffuse Authority | Steering committee with diffuse accountability and delayed decisions. | Decisions require multi-party consensus; no single person can kill or de-scope features. |
| **3** | **25** | Absent / Paralyzed Sponsor | Unassigned sponsor or political deadlock; no final tie-breaker. | Sponsor has changed repeatedly or is disengaged; critical blockers sit unresolved for >30 days. |

## D2: Delivery Commitment & Vendor / Internal SLA (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Binding Outcome SLA / Dedicated Capacity | Outcome-aligned vendor contract OR ring-fenced internal capacity with binding delivery SLAs. | Vendor payments tied to verified milestones, or internal teams formally committed with protected capacity and clear acceptance gates. |
| **1** | **7** | Capped T&M / Planned Sprint Commitments | Capped T&M with milestone sign-offs OR formal internal resource allocation with standard escalation SLAs. | Vendor burn is capped by gate reviews, or internal dependencies are backed by approved sprint commitments. |
| **2** | **13** | Uncapped T&M / "Best-Effort" Internal Support | Vague SOW with uncapped T&M OR informal internal "best-effort" support with no SLA. | Vendor bills hours without deliverable accountability, or internal teams help "when they have spare time" with zero binding dates. |
| **3** | **20** | Misaligned Vendor / Uncommitted Internal Teams | Adversarial vendor lock-in OR critical internal teams completely unallocated and unaccountable for delays. | Vendor profits from delays, or internal bottleneck teams treat the project as lowest priority with zero consequence for missed dates. |

## D3: Scope Governance & Baseline Integrity (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Hardened Baseline & Formal CCB | Ring-fenced MVP baseline with strict Change Control Board. | Every scope addition requires explicit budget, timeline, or trade-off approval. |
| **1** | **7** | Managed Backlog with Minor Creep | Managed backlog with minor informal additions. | Minor enhancements absorbed within sprint buffer without moving critical path dates. |
| **2** | **14** | Informal Scope Creep | Frequent unpriced scope additions via direct stakeholder pings. | Engineers build unvetted requests from side channels; baseline is outdated. |
| **3** | **20** | Uncontrolled Feature Sprawl | Unbounded scope expansion; "everything is P1" mandate. | Original business case abandoned; requirements change weekly without baseline resets. |

## D4: Contingency & Reserve Governance (Max: 20 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Ring-Fenced Risk Reserve (15–20%) | Dedicated risk reserve (15–20%) governed by explicit release triggers. | Separate management and contingency reserves backed by quantified risk register. |
| **1** | **7** | Modest Reserve (10–14%) | Modest buffer (10–14%) for known technical unknowns. | Standard 10% buffer included in budget, though release rules are informal. |
| **2** | **14** | Depleted Reserve (<5%) | Minimal reserve (<5%) already consumed early in lifecycle. | Contingency exhausted before build completion; any new risk causes budget overrun. |
| **3** | **20** | Zero Buffer / Optimistic Budgeting | Zero contingency; budget assumes 100% best-case execution. | Estimates padded downward to win approval; zero financial cushion for integration delays. |

## D5: Architectural Complexity & Legacy Drag (Max: 15 pts)

| Level | Points | Option | Description | Hover Criteria |
| :---: | :---: | :--- | :--- | :--- |
| **0** | **0** | Decoupled Modern Architecture | Decoupled interfaces with sandboxed integration testing. | Clean APIs, automated CI/CD pipelines, and isolated test environments available from Day 1. |
| **1** | **5** | Known Monolith with Clear APIs | Known legacy touchpoints with documented integration contracts. | Legacy dependencies mapped early with dedicated middleware/adapter team support. |
| **2** | **10** | Undocumented Legacy Dependencies | Heavy coupling to brittle legacy systems with undocumented schemas. | Upstream data models undocumented; integration requires reverse-engineering live systems. |
| **3** | **15** | Spaghetti Monolith / Custom Fork | Deep core-system customization with fragile point-to-point hacks. | High-risk core ERP/database modifications; single deployment breaks multiple downstream apps. |
