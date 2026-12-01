import {
  calculateDualModeDGRF,
  getDefaultProjectScores,
  getDefaultProductScores,
  getDimensionsForEvaluation,
  ProjectScores,
  ProductScores,
} from '../src/lib/engine/dual-mode-engine';

function runParityTests() {
  console.log('=================================================================');
  console.log('Running Locked DGRF Rubric & Penalty Engine Verification');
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

  // --- Sample 2: Critical High Risk (Project Mode Locked Penalty) ---
  console.log('\nTest 2: Sample 2 (Project Mode Locked Penalty: D1=25 && D2>=13 -> +10 PrjGov)');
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
    p4: 20,
    p5: 15, // Raw PreFlight sum = 100
  };
  const res2 = calculateDualModeDGRF('project', 'live', criticalProj, defaultProd);

  assert('Sample 2 Raw Gov is 100', res2.rawGov === 100, `Got ${res2.rawGov}`);
  assert('Sample 2 Penalty Active is true (D1=25 & D2=20 >= 13)', res2.penaltyActive === true, `Got ${res2.penaltyActive}`);
  assert('Sample 2 Gov Penalty is 10', res2.govPenalty === 10, `Got ${res2.govPenalty}`);
  assert('Sample 2 Del Penalty is 0 (Locked Project Mode rule)', res2.delPenalty === 0, `Got ${res2.delPenalty}`);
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
    p4: 7,
    p5: 5, // PreFlight sum = 34
  };
  const res3 = calculateDualModeDGRF('project', 'live', bufferProj, defaultProd);

  assert('Sample 3 Total Gov is 42', res3.totalGov === 42, `Got ${res3.totalGov}`);
  assert('Sample 3 Total Del is 34', res3.totalDel === 34, `Got ${res3.totalDel}`);
  assert('Sample 3 Buffer Zone is Active', res3.bufferZone.active === true, `Got ${res3.bufferZone.active}`);
  assert('Sample 3 Quadrant is Q3 (Gov 42 <= 50, Del 34 <= 50)', res3.quadrant.id === 'Q3', `Got ${res3.quadrant.id}`);

  // --- Sample 4: Pre-Flight Scoping O1–O5 Routing & Zero Del Penalty ---
  console.log('\nTest 4: Pre-Flight Scoping O1–O5 Routing & Locked Penalty Parity');
  const preFlightDims = getDimensionsForEvaluation('project', 'preflight', 'del');
  const liveDims = getDimensionsForEvaluation('project', 'live', 'del');
  assert('Pre-flight returns O1–O5 codes', preFlightDims.map((d) => d.code).join(',') === 'O1,O2,O3,O4,O5');
  assert(
    'Pre-flight O1 is Schedule Realism & Critical Path Feasibility',
    preFlightDims[0].name === 'Schedule Realism & Critical Path Feasibility',
    `Got ${preFlightDims[0].name}`
  );
  assert(
    'Live O1 is Schedule Drift & Critical Path Delay',
    liveDims[0].name === 'Schedule Drift & Critical Path Delay',
    `Got ${liveDims[0].name}`
  );
  const resPreFlightMax = calculateDualModeDGRF('project', 'preflight', { ...defaultProj, p1: 25, p2: 13 }, defaultProd);
  assert('Pre-flight has no extra Del penalty (locked formula)', resPreFlightMax.delPenalty === 0, `Got ${resPreFlightMax.delPenalty}`);

  // --- Sample 5: Locked Product Mode +12 Penalties (Discovery, PMF, Scale) ---
  console.log('\nTest 5: Locked Product Mode +12 Nonlinear Penalties (Discovery, PMF, Scale)');
  const discPenaltyScores: ProductScores = { ...defaultProd, p1: 25, p4: 14 }; // Raw Del = 25+7+7+14+5 = 58
  const resDisc = calculateDualModeDGRF('product', 'discovery', defaultProj, discPenaltyScores);
  assert('Discovery penalty triggers on P1=25 & P4>=14 (+12 -> 70)', resDisc.delPenalty === 12 && resDisc.totalDel === 70, `Got pen=${resDisc.delPenalty}, total=${resDisc.totalDel}`);

  const pmfPenaltyScores: ProductScores = { ...defaultProd, p1: 25, p2: 13 }; // Raw Del = 25+13+7+7+5 = 57
  const resPmf = calculateDualModeDGRF('product', 'pmf', defaultProj, pmfPenaltyScores);
  assert('PMF penalty triggers on P1=25 & P2>=13 (+12 -> 69)', resPmf.delPenalty === 12 && resPmf.totalDel === 69, `Got pen=${resPmf.delPenalty}, total=${resPmf.totalDel}`);

  const scalePenaltyScores: ProductScores = { ...defaultProd, p1: 25, p4: 14 }; // Raw Del = 58
  const resScale = calculateDualModeDGRF('product', 'scale', defaultProj, scalePenaltyScores);
  assert('Scale penalty triggers on P1=25 & P4>=14 (+12 -> 70)', resScale.delPenalty === 12 && resScale.totalDel === 70, `Got pen=${resScale.delPenalty}, total=${resScale.totalDel}`);

  console.log(`\nResults: ${passed} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

runParityTests();
