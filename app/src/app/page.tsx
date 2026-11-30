'use client';

import React, { useState, useMemo } from 'react';
import {
  GovernanceMode,
  ProjectScores,
  ProductScores,
  PROJECT_PHASES,
  PRODUCT_PHASES,
  calculateDualModeDGRF,
  getDefaultProjectScores,
  getDefaultProductScores,
  DualModeEvaluation,
} from '@/lib/engine/dual-mode-engine';
import { TriAgentOutput } from '@/lib/gemini';
import { DimensionSlider } from '@/components/cockpit/DimensionSlider';
import { RiskMatrix } from '@/components/matrix/RiskMatrix';
import { RiskRadar } from '@/components/radar/RiskRadar';
import { TriAgentModal } from '@/components/cockpit/TriAgentModal';
import {
  Briefcase,
  Boxes,
  Sparkles,
  RefreshCw,
  Clock,
  ArrowRight,
  Compass,
} from 'lucide-react';

export default function DiagnosticCockpitPage() {
  // Step 1: Mode Selection
  const [mode, setMode] = useState<GovernanceMode>('project');

  // Step 2: Phase Selection (2 Project Phases vs. 3 Product Phases)
  const [projectPhase, setProjectPhase] = useState<string>('live');
  const [productPhase, setProductPhase] = useState<string>('pmf');

  // Step 3: Questionnaires State
  const [activePart, setActivePart] = useState<'gov' | 'del'>('gov');
  const [projectScores, setProjectScores] = useState<ProjectScores>(getDefaultProjectScores());
  const [productScores, setProductScores] = useState<ProductScores>(getDefaultProductScores());

  // AI Tri-Agent Modal State
  const [isTriAgentModalOpen, setIsTriAgentModalOpen] = useState(false);
  const [triAgentBrief, setTriAgentBrief] = useState<TriAgentOutput | null>(null);
  const [isLoadingBrief, setIsLoadingBrief] = useState(false);

  const activePhase = mode === 'project' ? projectPhase : productPhase;
  const activePhases = mode === 'project' ? PROJECT_PHASES : PRODUCT_PHASES;

  // Real-time pure evaluation
  const evaluation: DualModeEvaluation = useMemo(() => {
    return calculateDualModeDGRF(mode, activePhase, projectScores, productScores);
  }, [mode, activePhase, projectScores, productScores]);

  // Handlers for score changes
  const handleProjectScoreChange = (key: keyof ProjectScores, val: any) => {
    setProjectScores((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleProductScoreChange = (key: keyof ProductScores, val: any) => {
    setProductScores((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleResetScores = () => {
    if (mode === 'project') {
      setProjectScores(getDefaultProjectScores());
    } else {
      setProductScores(getDefaultProductScores());
    }
  };

  // Generate Tri-Agent Squad AI Clinical Brief
  const handleGenerateTriAgentBrief = async () => {
    setIsLoadingBrief(true);
    try {
      const res = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          evaluation,
          projectContext: {
            name: mode === 'project' ? 'Enterprise Capital Transformation' : 'Digital SaaS Platform',
            industry: mode === 'project' ? 'Enterprise IT & Systems Integration' : 'Digital Product & Cloud SaaS',
            budget: mode === 'project' ? '$25M Capital IT' : '$5M Annual Run-Rate',
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`Failed to generate brief: ${res.statusText}`);
      }

      const data = await res.json();
      setTriAgentBrief(data.brief);
      setIsTriAgentModalOpen(true);
    } catch (err) {
      console.error('Error generating AI clinical brief:', err);
    } finally {
      setIsLoadingBrief(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#080C14] text-slate-100">
      {/* 1. Sticky Left Calibration Sidebar */}
      <aside className="w-full lg:w-80 lg:sticky lg:top-0 lg:h-screen shrink-0 bg-[#0B111E] border-b lg:border-b-0 lg:border-r border-[#1E293B] flex flex-col justify-between p-5 overflow-y-auto z-20">
        <div className="space-y-6">
          {/* Top Brand Block */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-sky-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-400/30 shrink-0">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                DeliveryPulse
              </h1>
              <p className="text-xs text-slate-400 font-mono">DGRF Diagnostic Cockpit</p>
            </div>
          </div>

          {/* Section 1 — Governance Mode Selector (Vertical Stacked Cards) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Governance Mode
              </span>
              <span className="text-[10px] font-mono text-slate-500">Selection</span>
            </div>

            {/* Enterprise Project Mode Card */}
            <div
              onClick={() => setMode('project')}
              className={`cursor-pointer rounded-xl p-3.5 border transition-all text-left relative overflow-hidden flex flex-col justify-between ${
                mode === 'project'
                  ? 'border-indigo-500/80 bg-indigo-950/20 shadow-md shadow-indigo-500/10 ring-1 ring-indigo-500/40'
                  : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors shrink-0 mt-0.5 ${
                      mode === 'project'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white leading-snug">Enterprise Project Mode (DGRF-Project)</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Fixed-Scope, Capital IT & Integration</p>
                  </div>
                </div>
                {mode === 'project' && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">
                    ACTIVE
                  </span>
                )}
              </div>
            </div>

            {/* Digital Product Mode Card */}
            <div
              onClick={() => setMode('product')}
              className={`cursor-pointer rounded-xl p-3.5 border transition-all text-left relative overflow-hidden flex flex-col justify-between ${
                mode === 'product'
                  ? 'border-sky-500/80 bg-sky-950/20 shadow-md shadow-sky-500/10 ring-1 ring-sky-500/40'
                  : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors shrink-0 mt-0.5 ${
                      mode === 'product'
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Boxes className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white leading-snug">Digital Product Mode (DGRF-Product)</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Outcome-Driven SaaS & Continuous Discovery</p>
                  </div>
                </div>
                {mode === 'product' && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-sky-500/20 text-sky-300 border border-sky-500/40 shrink-0">
                    ACTIVE
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Section 2 — Lifecycle Phase Calibration (Dynamic Vertical Radio Pills) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Lifecycle Phase Calibration
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {mode === 'project' ? '2 Phases' : '3 Phases'}
              </span>
            </div>

            <div className="space-y-2">
              {activePhases.map((phase) => {
                const isSelected = activePhase === phase.id;
                return (
                  <div
                    key={phase.id}
                    onClick={() => {
                      if (mode === 'project') setProjectPhase(phase.id);
                      else setProductPhase(phase.id);
                    }}
                    className={`cursor-pointer rounded-xl p-3 border transition-all text-left flex items-start gap-3 ${
                      isSelected
                        ? mode === 'project'
                          ? 'border-indigo-500/80 bg-indigo-950/25 shadow-sm ring-1 ring-indigo-500/40'
                          : 'border-sky-500/80 bg-sky-950/25 shadow-sm ring-1 ring-sky-500/40'
                        : 'border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50'
                    }`}
                  >
                    {/* Radio Circle Indicator */}
                    <div
                      className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? mode === 'project'
                            ? 'border-indigo-400 bg-indigo-500/20'
                            : 'border-sky-400 bg-sky-500/20'
                          : 'border-slate-600 bg-slate-950'
                      }`}
                    >
                      {isSelected && (
                        <div
                          className={`h-2 w-2 rounded-full ${
                            mode === 'project' ? 'bg-indigo-400' : 'bg-sky-400'
                          }`}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-100 truncate">
                          {mode === 'project'
                            ? phase.id === 'preflight'
                              ? 'Pre-Flight Scoping'
                              : 'In-Flight / Live Delivery'
                            : phase.id === 'discovery'
                            ? '1. Discovery & 0-to-1'
                            : phase.id === 'pmf'
                            ? '2. PMF & Retention'
                            : '3. Scale & Expansion'}
                        </h4>
                      </div>
                      <p className="text-[10px] text-slate-400 italic mt-0.5 leading-snug">
                        {mode === 'project'
                          ? phase.id === 'preflight'
                            ? 'Mandate clarity, contracting & baseline ring-fencing'
                            : 'Change discipline, burn drift & regression friction'
                          : phase.id === 'discovery'
                          ? 'Problem-solution fit, interview velocity & pivot speed'
                          : phase.id === 'pmf'
                          ? 'Cohort retention curves, activation & stickiness'
                          : 'Unit economics (LTV/CAC), CI/CD flow & tech debt'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Live Telemetry Ticker & Primary CTA (Pinned at bottom of Sidebar) */}
        <div className="pt-4 mt-6 border-t border-[#1E293B] space-y-3">
          {/* Compact Live Summary Card */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800/80 p-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">Gov:</span>
                <span className="px-1.5 py-0.5 rounded font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {evaluation.totalGov}/100
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">{mode === 'project' ? 'Del:' : 'Traction:'}</span>
                <span className="px-1.5 py-0.5 rounded font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  {evaluation.totalDel}/100
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border truncate ${evaluation.quadrant.badgeClass}`}
              >
                {evaluation.quadrant.id}: {evaluation.quadrant.name}
              </span>
              {evaluation.bufferZone.active && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shrink-0">
                  Buffer [40–60]
                </span>
              )}
            </div>

            {evaluation.penaltyActive && (
              <div className="px-2 py-1 rounded bg-rose-500/10 border border-rose-500/30 text-[10px] font-mono text-rose-300 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse shrink-0" />
                <span className="truncate">Nonlinear Coupling Penalty Triggered</span>
              </div>
            )}
          </div>

          {/* Primary Action Button */}
          <button
            onClick={handleGenerateTriAgentBrief}
            disabled={isLoadingBrief}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isLoadingBrief ? 'Consulting Tri-Agent Squad...' : 'Generate AI Clinical Brief'}</span>
          </button>

          {/* Subtle Reset Link */}
          <div className="text-center">
            <button
              onClick={handleResetScores}
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-300 transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Reset Scores</span>
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Main Diagnostic Workspace */}
      <main className="flex-1 p-6 lg:p-8 space-y-8 overflow-x-hidden">
        {/* Step 1: Two-Part Diagnostic Questionnaire (10 Dimensions) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400 border border-indigo-500/30">
                1
              </span>
              <h2 className="text-base font-semibold text-slate-100">Step 1: Two-Part Diagnostic Questionnaire</h2>
              <span className="text-xs text-slate-400">— 10 Discrete Clickable Radio-Cards</span>
            </div>

            {/* Quick stats indicator */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400">Gov Score:</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                {evaluation.totalGov}/100
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">{mode === 'project' ? 'Del Score:' : 'Traction Score:'}</span>
              <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 font-bold">
                {evaluation.totalDel}/100
              </span>
            </div>
          </div>

          {/* Dynamic Dimension Slider */}
          <DimensionSlider
            mode={mode}
            phase={activePhase}
            activePart={activePart}
            onPartChange={setActivePart}
            projectScores={projectScores}
            productScores={productScores}
            onProjectScoreChange={handleProjectScoreChange}
            onProductScoreChange={handleProductScoreChange}
            penaltyActive={evaluation.penaltyActive}
            penaltyMessage={evaluation.penaltyMessage}
          />
        </section>

        {/* Step 2: Real-Time Diagnostic Outputs */}
        <section className="space-y-4 pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400 border border-indigo-500/30">
                2
              </span>
              <h2 className="text-base font-semibold text-slate-100">Step 2: Real-Time Diagnostic Outputs</h2>
              <span className="text-xs text-slate-400">— Mathematical coordinate & radar projection</span>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${evaluation.quadrant.badgeClass}`}>
                {evaluation.quadrant.id}: {evaluation.quadrant.name}
              </span>
            </div>
          </div>

          {/* Grid Layout: 2x2 Matrix & Radar + Directives */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {/* Left: 2x2 Matrix */}
            <div className="h-full">
              <RiskMatrix evaluation={evaluation} />
            </div>

            {/* Right: 10-Axis Live Radar & Score Breakdown */}
            <div className="h-full flex flex-col justify-between space-y-6">
              <RiskRadar evaluation={evaluation} />

              {/* 72-Hour Reset Directive Card */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-2.5 mb-3 text-amber-400">
                  <Clock className="h-5 w-5" />
                  <h3 className="text-sm font-bold tracking-tight text-white">
                    {evaluation.immediate72HourReset.title}
                  </h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                      Immediate Mandate / Triage Action
                    </span>
                    <p className="text-slate-200 font-medium leading-relaxed">
                      {evaluation.immediate72HourReset.action}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                      Enforceable Deliverable (72h Horizon)
                    </span>
                    <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                      {evaluation.immediate72HourReset.deliverable}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    Diagnostic Confidence: <strong className="text-emerald-400 font-mono">Deterministic (100%)</strong>
                  </span>
                  <button
                    onClick={handleGenerateTriAgentBrief}
                    disabled={isLoadingBrief}
                    className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                  >
                    Deep AI Advisory Squad
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Footer Attribution */}
        <footer className="border-t border-[#1E293B] pt-6 pb-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-slate-300 font-semibold">DeliveryPulse (DGRF Framework)</span> — Authored by <strong className="text-white">Ali Maleki</strong> (MBA, PMP) · Brno, Czech Republic.
            </div>
            <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px]">
              <span>Peer-Reviewed October 2026</span>
              <span>•</span>
              <span>PM World Journal</span>
              <span>•</span>
              <span>Tri-Agent Squad (Gemini)</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Tri-Agent Squad AI Clinical Brief Modal */}
      <TriAgentModal
        isOpen={isTriAgentModalOpen}
        onClose={() => setIsTriAgentModalOpen(false)}
        brief={triAgentBrief}
        evaluation={evaluation}
        projectName={mode === 'project' ? 'Enterprise Capital Transformation' : 'Digital SaaS Platform'}
      />
    </div>
  );
}
