'use client';

import React, { useState, useMemo, useRef } from 'react';
import {
  GovernanceMode,
  ProjectScores,
  ProductScores,
  calculateDualModeDGRF,
  getDefaultProjectScores,
  getDefaultProductScores,
  DualModeEvaluation,
} from '@/lib/engine/dual-mode-engine';
import { TriAgentOutput } from '@/lib/gemini';
import { DimensionAccordion } from '@/components/cockpit/DimensionAccordion';
import { LiveResultSidebar } from '@/components/cockpit/LiveResultSidebar';
import { TriAgentModal } from '@/components/cockpit/TriAgentModal';
import { Clock } from 'lucide-react';

export default function DiagnosticCockpitPage() {
  // Mode Selection: 'project' | 'product'
  const [mode, setMode] = useState<GovernanceMode>('project');

  // Lifecycle Phase Selection
  // Project: 'preflight' | 'live'
  // Product: 'discovery' | 'pmf' | 'scale'
  const [projectPhase, setProjectPhase] = useState<string>('preflight');
  const [productPhase, setProductPhase] = useState<string>('discovery');

  // Part Switcher: 'gov' (Part 1) | 'del' (Part 2)
  const [activePart, setActivePart] = useState<'gov' | 'del'>('gov');

  // Scores State
  const [projectScores, setProjectScores] = useState<ProjectScores>(getDefaultProjectScores());
  const [productScores, setProductScores] = useState<ProductScores>(getDefaultProductScores());

  // AI Tri-Agent Modal State
  const [isTriAgentModalOpen, setIsTriAgentModalOpen] = useState(false);
  const [triAgentBrief, setTriAgentBrief] = useState<TriAgentOutput | null>(null);
  const [isLoadingBrief, setIsLoadingBrief] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  const activePhase = mode === 'project' ? projectPhase : productPhase;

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

  const handleSeeFullResults = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-[#F2F5FB] flex flex-col font-sans">
      {/* 1. TOP HEADER BAR */}
      <header className="border-b border-[#24304B] bg-[#0A0F1D] px-6 sm:px-10 py-3.5 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Left: Brand Logo & Subtitle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#3B4BD8] via-[#4DB2FF] to-[#5EEAD4] flex items-center justify-center shadow-lg shadow-[#3B4BD8]/20 border border-[#4DB2FF]/40">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-base text-[#F2F5FB] tracking-tight block leading-none">
                DeliveryPulse
              </span>
              <span className="text-xs text-[#8F9BB5] font-mono leading-tight">
                DGRF diagnostic cockpit
              </span>
            </div>
          </div>

          {/* Center: Mode Toggle */}
          <div className="flex items-center bg-[#0F1626] p-1 rounded-xl border border-[#24304B] shrink-0">
            <button
              type="button"
              onClick={() => setMode('project')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'project'
                  ? 'border border-[#4DB2FF] bg-[#12233F] text-[#F2F5FB] shadow-sm'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              Enterprise Project · Fixed-scope IT
            </button>
            <button
              type="button"
              onClick={() => setMode('product')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'product'
                  ? 'border border-[#4DB2FF] bg-[#12233F] text-[#F2F5FB] shadow-sm'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              Digital Product · SaaS
            </button>
          </div>

          {/* Right: Segmented Lifecycle Phase Control */}
          <div className="flex items-center bg-[#0F1626] p-1 rounded-xl border border-[#24304B] shrink-0">
            {mode === 'project' ? (
              <>
                <button
                  type="button"
                  onClick={() => setProjectPhase('preflight')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    projectPhase === 'preflight'
                      ? 'bg-[#3B4BD8] text-white shadow-sm'
                      : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
                  }`}
                >
                  Pre-flight
                </button>
                <button
                  type="button"
                  onClick={() => setProjectPhase('live')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    projectPhase === 'live'
                      ? 'bg-[#3B4BD8] text-white shadow-sm'
                      : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
                  }`}
                >
                  In-flight
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setProductPhase('discovery')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    productPhase === 'discovery'
                      ? 'bg-[#3B4BD8] text-white shadow-sm'
                      : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
                  }`}
                >
                  Discovery
                </button>
                <button
                  type="button"
                  onClick={() => setProductPhase('pmf')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    productPhase === 'pmf'
                      ? 'bg-[#3B4BD8] text-white shadow-sm'
                      : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
                  }`}
                >
                  PMF
                </button>
                <button
                  type="button"
                  onClick={() => setProductPhase('scale')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    productPhase === 'scale'
                      ? 'bg-[#3B4BD8] text-white shadow-sm'
                      : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
                  }`}
                >
                  Scale
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. BODY: 2 COLUMNS (Desktop: minmax(0,1fr) + 440px fixed) */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-8">
        <div className="flex flex-col xl:flex-row gap-8 items-start">
          {/* Left Column: Questionnaire Accordion */}
          <main className="flex-1 min-w-0 w-full">
            <DimensionAccordion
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
              onSeeFullResults={handleSeeFullResults}
            />
          </main>

          {/* Right Column: Sticky Live Results (440px fixed on desktop) */}
          <aside
            ref={resultsRef}
            className="w-full xl:w-[440px] shrink-0 xl:sticky xl:top-[88px]"
          >
            <LiveResultSidebar
              evaluation={evaluation}
              onOpenTriAgentModal={handleGenerateTriAgentBrief}
              isLoadingBrief={isLoadingBrief}
            />
          </aside>
        </div>
      </div>

      {/* 3. FOOTER */}
      <footer className="border-t border-[#24304B] py-5 px-6 sm:px-10 text-xs text-[#8F9BB5] bg-[#0A0F1D]">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            DeliveryPulse (DGRF framework) · Authored by <strong className="text-[#C9D1E3]">Ali Maleki</strong>, Brno
          </div>
          <div className="font-mono text-[11px] text-[#8F9BB5]">
            Peer-reviewed October 2026 · PM World Journal
          </div>
        </div>
      </footer>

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
