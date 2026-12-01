# DGRF PrjModule: Project Delivery & Governance Risk Framework

The **PrjModule** is the core operational risk engine of the Delivery & Governance Risk Framework (DGRF). It provides an actuarial, non-linear diagnostic methodology designed to decouple **Structural Governance (`PrjGov`)** from **Operational Delivery (`PrjDel`)**.

---

## 1. Architectural Philosophy: Decoupling Governance from Execution

Enterprise IT audits routinely fail because they compress multidimensional organizational dynamics into scalar status metrics or superficial Red-Amber-Green (RAG) dashboards. This conflates two distinct organizational domains:

1. **Structural Governance ($\text{PrjGov}$, Y-Axis):** Upstream constraints, institutional power distribution, contractual risk allocation, scope control authority, contingency reserves, and architectural boundaries.
2. **Operational Delivery ($\text{PrjDel}$, X-Axis):** Downstream execution kinetics, critical path velocity, defect discovery/burn-down, earned capital efficiency, team cognitive load, and reporting candor.

By isolating these two axes, DGRF prevents the common failure mode of treating governance pathologies with delivery remedies (e.g., adding status meetings or micromanaging sprint velocity when the true bottleneck is an adversarial fixed-price vendor contract).

---

## 2. Operational Branching Formula

Project evaluation requirements vary fundamentally across lifecycle stages. In early inception and procurement phases, live delivery metrics (e.g., defect burn-down, EVM indices) do not yet exist. Therefore, DGRF applies deterministic operational branching:

$$\text{PrjDel} = \begin{cases} \text{PrjPreFlight} & \text{if } \text{Phase} \in \{\text{Phase 0, Inception, Scoping, Pre-Contract}\} \\ \text{PrjLive} & \text{if } \text{Phase} \in \{\text{Active Execution, System Integration, Cutover}\} \end{cases}$$

- **$\text{PrjGov}$ (D1–D5):** Evaluated continuously across both project lifecycle phases (0–100 pts).
- **$\text{PrjPreFlight}$ (O1–O5):** Stress-tests baseline readiness & realism before capital commit (0–100 pts).
- **$\text{PrjLive}$ (O1–O5):** Tracks observed execution telemetry and delivery drift in flight (0–100 pts).

---

## 3. Formal Mathematical Formulations (Locked)

### A. Base Score Calculations
Each dimension is scored across 4 levels (Level 0–3, 0 to 100 points total per axis):

$$\text{rawPrjGov} = \sum_{i=1}^5 D_i \in [0, 100]$$

$$\text{PrjDel} = \sum_{j=1}^5 O_j \in [0, 100]$$

- **Score Floor:** **0 points** (Level 0 across all 5 dimensions).
- **Score Ceiling:** **100 points** ($25 + 20 + 20 + 20 + 15 = 100$).

---

### B. Locked Non-Linear Cross-Dimensional Interaction Penalty

When executive decision rights are paralyzed ($D_1 = 25$) and the enterprise is locked into an uncapped T&M or misaligned vendor contract ($D_2 \ge 13$), vendor opportunism runs unchecked because no single executive has the authority to enforce milestones or negotiate scope trade-offs:

```ts
if (D1 === 25 && D2 >= 13) {
  PrjGov = Math.min(100, rawPrjGov + 10);
}
```

See the complete locked diagnostic rubric in [`docs/dgrf-diagnostic-rubric.md`](../../docs/dgrf-diagnostic-rubric.md).

---

## 4. The 2x2 Diagnostic Matrix & Empirical Buffer Zone

```text
       Governance Risk (Score_gov, Y-Axis)
         100 ┌─────────────────────────┬─────────────────────────┐
             │                         │                         │
             │           Q2            │           Q1            │
             │   Fragile Governance    │   Systemic Fragility    │
             │  "Heroic Sinking Ship"  │  "Immediate Work-Stop"  │
             │                         │                         │
          50 ├ - - - - - - - - - - - - ┼ - - - - - - - - - - - - ┤
             │                         │                         │
             │           Q3            │           Q4            │
             │   Resilient Conditions  │   Execution Constraint  │
             │  "Target Operating Org" │  "Technical Debt Drag"  │
             │                         │                         │
           0 └─────────────────────────┴─────────────────────────┘
             0                        50                       100
                    Operational Delivery Risk (Score_del, X-Axis)
```

### Quadrant Clinical Taxonomy
- **$Q_1$: Systemic Fragility ($\text{Score}_{\text{gov}} \ge 50, \text{Score}_{\text{del}} \ge 50$)**  
  *Pathology:* Dual structural-operational collapse.  
  *Clinical Prescription:* **Immediate Capital Freeze / Work-Stop.** Continuing execution burns cash without delivering capability. Renegotiate or terminate vendor contracts, replace steering committees with a single accountable owner, and descope to an irreducible core slice.
- **$Q_2$: Fragile Governance ($\text{Score}_{\text{gov}} \ge 50, \text{Score}_{\text{del}} < 50$)**  
  *Pathology:* "Heroic Engineers on a Sinking Ship." Competent engineering teams hit sprint milestones, but upstream contracts, authority, and scope control are crumbling.  
  *Clinical Prescription:* **Upstream Structural Reform.** Shield the engineering team from organizational politics. Restructure steering bodies and enforce CCB discipline before engineer burnout triggers a drop into $Q_1$.
- **$Q_3$: Resilient Conditions ($\text{Score}_{\text{gov}} < 50, \text{Score}_{\text{del}} < 50$)**  
  *Pathology:* Target enterprise operating equilibrium. Single-threaded ownership, aligned procurement, disciplined scope control, sustainable team morale, and candid reporting.  
  *Clinical Prescription:* **Autonomous Preservation.** Maintain existing governance cadences; conduct periodic preventative health checks; prevent extraneous executive meddling.
- **$Q_4$: Execution Constraint ($\text{Score}_{\text{gov}} < 50, \text{Score}_{\text{del}} \ge 50$)**  
  *Pathology:* "Sound Ship, Struggling Crew." Strong governance and budget, but ground execution is choking on monolithic architecture, legacy dependencies, or test automation bottlenecks.  
  *Clinical Prescription:* **Operational Enablement & Debt Refactoring.** Do NOT introduce more project managers or administrative governance. Inject senior principal architecture mentoring, automate regression pipelines, and reduce work-in-progress (WIP).

---

### The $[40, 60]$ Empirical Buffer Zone

Deterministic thresholding at $\theta = 50$ creates edge-case sensitivity where a single anchor shift alters the strategic diagnosis. DGRF resolves this through the **Empirical Buffer Zone**:

$$\text{inBufferZone} \iff \left(\text{Score}_{\text{gov}} \in [40, 60]\right) \lor \left(\text{Score}_{\text{del}} \in [40, 60]\right)$$

When an initiative enters the buffer zone, the diagnosis is marked as **metastable**. In this state:
1. Automated classification is treated as provisional.
2. A formal qualitative audit is mandated across high-risk dimensions.
3. Pre-emptive governance interventions are triggered before the project crosses the irreversible 50-point threshold.

---

## 5. Technical Documentation Index

- [Structural Governance Rubric (D1–D5)](./prj-gov.md)
- [Active Execution & EVM Telemetry Rubric (O1–O5)](./prj-del-live.md)
- [Pre-Contract Baseline Assumption Audit Rubric (P1–P5)](./prj-del-preflight.md)
- [JSON Schema Definitions](./schemas/)
