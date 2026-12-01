import {
  calculateDualModeDGRF,
  getDefaultProjectScores,
  getDefaultProductScores,
  ProjectScores,
} from '../src/lib/engine/dual-mode-engine';

function runParityTests() {
  console.log('=================================================================');
  console.log('Running UI Parity & Calculation Engine Verification (3 Sample Sets)');
  console.log('=================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(name: string, condition: boolean, detail?: string) {
    if (condition) {
      console.log(`  [PASS] ${name}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${name} -> ${detail}`);
      failed++;
    }
  }

  // --- Sample 1: Default Baseline (Level 1 across all dimensions) ---
  console.log('Test 1: Sample 1 (Default Level 1 Baseline - Resilient Equilibrium)');
  const defaultProj = getDefaultProjectScores();
  const defaultProd = getDefaultProductScores();
  const res1 = calculateDualModeDGRF('project', 'preflight', defaultProj, defaultProd);

  assert('Sample 1 Gov Raw is 34 (8+7+7+7+5)', res1.rawGov === 34, `Got ${res1.rawGov}`);
  assert('Sample 1 Del Raw is 34 (8+7+7+7+5)', res1.rawDel === 34, `Got ${res1.rawDel}`);
  assert('Sample 1 Penalty is 0', res1.govPenalty === 0 && res1.delPenalty === 0, `Gov: ${res1.govPenalty}, Del: ${res1.delPenalty}`);
  assert('Sample 1 Total Gov is 34', res1.totalGov === 34, `Got ${res1.totalGov}`);
  assert('Sample 1 Total Del is 34', res1.totalDel === 34, `Got ${res1.totalDel}`);
  assert('Sample 1 Quadrant is Q3 (Resilient Equilibrium)', res1.quadrant.id === 'Q3', `Got ${res1.quadrant.id}`);
  assert('Sample 1 BufferZone is inactive', res1.bufferZone.active === false, `Got ${res1.bufferZone.active}`);

  // --- Sample 2: Critical High Risk (Max Level 3 with Nonlinear Penalty) ---
  console.log('\nTest 2: Sample 2 (Critical Systemic Fragility - D1=25, D2=20 -> Penalty Triggered)');
  const criticalProj: ProjectScores = {
    d1: 25,
    d2: 20,
    d3: 20,
    d4: 20,
    d5: 15, // Raw Gov sum = 100
    o1: 25,
    o2: 20,
    o3: 20,
    o4: 20,
    o5: 15, // Raw Del sum = 100
    p1: 25,
    p2: 20,
    p3: 20,
    p4: 15,
    p5: 20, // Raw PreFlight sum = 100
  };
  const res2 = calculateDualModeDGRF('project', 'live', criticalProj, defaultProd);

  assert('Sample 2 Raw Gov is 100', res2.rawGov === 100, `Got ${res2.rawGov}`);
  assert('Sample 2 Penalty Active is true (D1=25 & D2=20 >= 13)', res2.penaltyActive === true, `Got ${res2.penaltyActive}`);
  assert('Sample 2 Gov Penalty is 10', res2.govPenalty === 10, `Got ${res2.govPenalty}`);
  assert('Sample 2 Final Gov capped at 100', res2.totalGov === 100, `Got ${res2.totalGov}`);
  assert('Sample 2 Total Del is 100', res2.totalDel === 100, `Got ${res2.totalDel}`);
  assert('Sample 2 Quadrant is Q1 (Systemic Fragility)', res2.quadrant.id === 'Q1', `Got ${res2.quadrant.id}`);

  // --- Sample 3: Transition Buffer Zone [40-60] Boundary ---
  console.log('\nTest 3: Sample 3 (Metastable Transitional Buffer Zone [40–60])');
  const bufferProj: ProjectScores = {
    d1: 16,
    d2: 7,
    d3: 7,
    d4: 7,
    d5: 5, // Gov sum = 42 (within [40, 60])
    o1: 8,
    o2: 7,
    o3: 7,
    o4: 7,
    o5: 5, // Del sum = 34 (< 40)
    p1: 8,
    p2: 7,
    p3: 7,
    p4: 5,
    p5: 7, // PreFlight sum = 34
  };
  const res3 = calculateDualModeDGRF('project', 'live', bufferProj, defaultProd);

  assert('Sample 3 Total Gov is 42', res3.totalGov === 42, `Got ${res3.totalGov}`);
  assert('Sample 3 Total Del is 34', res3.totalDel === 34, `Got ${res3.totalDel}`);
  assert('Sample 3 Buffer Zone is Active', res3.bufferZone.active === true, `Got ${res3.bufferZone.active}`);
  assert('Sample 3 Quadrant is Q3 (Gov 42 <= 50, Del 34 <= 50)', res3.quadrant.id === 'Q3', `Got ${res3.quadrant.id}`);

  console.log(`\nResults: ${passed} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

runParityTests();
