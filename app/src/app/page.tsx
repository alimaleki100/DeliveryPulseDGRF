'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  GovernanceMode,
  ProjectScores,
  ProductScores,
  calculateDualModeDGRF,
  getDefaultProjectScores,
  getDefaultProductScores,
  DualModeEvaluation,
} from '@/lib/engine/dual-mode-engine';
import { Lang, UI_COPY, localizeEvaluation } from '@/lib/i18n/dgrf-i18n';
import { TriAgentOutput } from '@/lib/gemini';
import { DimensionAccordion } from '@/components/cockpit/DimensionAccordion';
import { LiveResultSidebar } from '@/components/cockpit/LiveResultSidebar';
import { TriAgentModal } from '@/components/cockpit/TriAgentModal';
import { Clock } from 'lucide-react';

export default function DiagnosticCockpitPage() {
  // Language State: 'en' | 'fa'
  const [lang, setLang] = useState<Lang>('en');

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
  const [hasHydrated, setHasHydrated] = useState(false);

  const t = UI_COPY[lang];
  const isRtl = lang === 'fa';

  // Restore state from localStorage on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('deliverypulse_lang');
      if (savedLang === 'en' || savedLang === 'fa') {
        setLang(savedLang);
      }
      const savedMode = localStorage.getItem('deliverypulse_mode');
      if (savedMode === 'project' || savedMode === 'product') {
        setMode(savedMode);
      }
      const savedPrjPhase = localStorage.getItem('deliverypulse_project_phase');
      if (savedPrjPhase === 'preflight' || savedPrjPhase === 'live') {
        setProjectPhase(savedPrjPhase);
      }
      const savedPrdPhase = localStorage.getItem('deliverypulse_product_phase');
      if (savedPrdPhase === 'discovery' || savedPrdPhase === 'pmf' || savedPrdPhase === 'scale') {
        setProductPhase(savedPrdPhase);
      }
      const savedPart = localStorage.getItem('deliverypulse_active_part');
      if (savedPart === 'gov' || savedPart === 'del') {
        setActivePart(savedPart);
      }
      const savedPrjScores = localStorage.getItem('deliverypulse_project_scores');
      if (savedPrjScores) {
        setProjectScores({ ...getDefaultProjectScores(), ...JSON.parse(savedPrjScores) });
      }
      const savedPrdScores = localStorage.getItem('deliverypulse_product_scores');
      if (savedPrdScores) {
        setProductScores({ ...getDefaultProductScores(), ...JSON.parse(savedPrdScores) });
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  // Sync document dir & lang attributes + persist language
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    }
    if (!hasHydrated) return;
    try {
      localStorage.setItem('deliverypulse_lang', lang);
    } catch (e) {
      console.warn('Could not write language to localStorage', e);
    }
  }, [lang, hasHydrated]);

  // Persist diagnostic state to localStorage on changes
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('deliverypulse_mode', mode);
      localStorage.setItem('deliverypulse_project_phase', projectPhase);
      localStorage.setItem('deliverypulse_product_phase', productPhase);
      localStorage.setItem('deliverypulse_active_part', activePart);
      localStorage.setItem('deliverypulse_project_scores', JSON.stringify(projectScores));
      localStorage.setItem('deliverypulse_product_scores', JSON.stringify(productScores));
    } catch (e) {
      console.warn('Could not write to localStorage', e);
    }
  }, [hasHydrated, mode, projectPhase, productPhase, activePart, projectScores, productScores]);

  const activePhase = mode === 'project' ? projectPhase : productPhase;

  // Real-time pure deterministic evaluation (English canonical for API & math)
  const rawEvaluation: DualModeEvaluation = useMemo(() => {
    return calculateDualModeDGRF(mode, activePhase, projectScores, productScores);
  }, [mode, activePhase, projectScores, productScores]);

  // Localized view for display
  const evaluation: DualModeEvaluation = useMemo(() => {
    return localizeEvaluation(rawEvaluation, lang);
  }, [rawEvaluation, lang]);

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

  // Keyboard navigation for accessible radiogroups
  const handleProjectTypeKeyDown = (e: React.KeyboardEvent, current: GovernanceMode) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setMode(current === 'project' ? 'product' : 'project');
    }
  };

  const handleProjectPhaseKeyDown = (e: React.KeyboardEvent, current: string) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setProjectPhase(current === 'preflight' ? 'live' : 'preflight');
    }
  };

  const productPhases = ['discovery', 'pmf', 'scale'];
  const handleProductPhaseKeyDown = (e: React.KeyboardEvent, current: string) => {
    const idx = productPhases.indexOf(current);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setProductPhase(productPhases[(idx + 1) % productPhases.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setProductPhase(productPhases[(idx - 1 + productPhases.length) % productPhases.length]);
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
          evaluation: rawEvaluation,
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
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#0A0F1D] text-[#F2F5FB] flex flex-col ${
        isRtl ? "font-['Vazirmatn',sans-serif] font-fa" : 'font-sans'
      }`}
    >
      {/* 1. TOP HEADER BAR: Brand Logo + Title/Subtitle + EN/FA Switcher */}
      <header className="border-b border-[#24304B] bg-[#0A0F1D] px-6 sm:px-10 py-3.5 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#3B4BD8] via-[#4DB2FF] to-[#5EEAD4] flex items-center justify-center shadow-lg shadow-[#3B4BD8]/20 border border-[#4DB2FF]/40 shrink-0">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-base text-[#F2F5FB] tracking-tight block leading-none" dir="ltr">
                {t.appTitle}
              </span>
              <span className={`text-xs text-[#8F9BB5] leading-tight block mt-0.5 ${isRtl ? '' : 'font-mono'}`}>
                {t.appSubtitle}
              </span>
            </div>
          </div>

          {/* Language Toggle Pill: EN | فارسی */}
          <div
            role="group"
            aria-label="Language switcher"
            dir="ltr"
            className="inline-flex items-center border border-[#27272A] bg-[#111113] rounded-md p-0.5 text-xs font-mono shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-[#24304B] text-[#F2F5FB] shadow-sm'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('fa')}
              aria-pressed={lang === 'fa'}
              className={`px-2.5 py-1 rounded text-xs font-semibold font-fa transition-all ${
                lang === 'fa'
                  ? 'bg-[#24304B] text-[#F2F5FB] shadow-sm'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              فارسی
            </button>
          </div>
        </div>
      </header>

      {/* 2. BODY: 2 COLUMNS (Desktop: minmax(0,1fr) + 440px fixed) */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-8">
        <div className="flex flex-col xl:flex-row gap-8 items-start">
          {/* Primary Column: Context Strip + Questionnaire Accordion */}
          <main className="flex-1 min-w-0 w-full space-y-6">
            {/* PROJECT CONTEXT STRIP */}
            <section aria-label={t.contextEyebrow} className="space-y-2.5">
              <span
                className={`text-[12px] uppercase text-[#8F9BB5] font-semibold block ${
                  isRtl ? '' : 'font-mono tracking-wider'
                }`}
              >
                {t.contextEyebrow}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Card 1: Mode Selector */}
                <div className="rounded-xl bg-[#0F1626] border border-[#24304B] p-4 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#C9D1E3] block mb-2">
                      {t.modeQuestion}
                    </span>
                    <div
                      role="radiogroup"
                      aria-label={t.modeQuestion}
                      className="flex items-center bg-[#0B111E] p-1 rounded-lg border border-[#1E293B] gap-1"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={mode === 'project'}
                        tabIndex={mode === 'project' ? 0 : -1}
                        onClick={() => setMode('project')}
                        onKeyDown={(e) => handleProjectTypeKeyDown(e, 'project')}
                        className={`flex-1 min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                          mode === 'project'
                            ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                            : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                        }`}
                      >
                        {t.modeProject}
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={mode === 'product'}
                        tabIndex={mode === 'product' ? 0 : -1}
                        onClick={() => setMode('product')}
                        onKeyDown={(e) => handleProjectTypeKeyDown(e, 'product')}
                        className={`flex-1 min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                          mode === 'product'
                            ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                            : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                        }`}
                      >
                        {t.modeProduct}
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#8F9BB5] leading-relaxed">
                    {mode === 'project' ? t.modeProjectHelper : t.modeProductHelper}
                  </p>
                </div>

                {/* Card 2: Phase Selector */}
                <div className="rounded-xl bg-[#0F1626] border border-[#24304B] p-4 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#C9D1E3] block mb-2">
                      {t.phaseQuestion}
                    </span>
                    <div
                      role="radiogroup"
                      aria-label={t.phaseQuestion}
                      className="flex items-center bg-[#0B111E] p-1 rounded-lg border border-[#1E293B] gap-1"
                    >
                      {mode === 'project' ? (
                        <>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={projectPhase === 'preflight'}
                            tabIndex={projectPhase === 'preflight' ? 0 : -1}
                            onClick={() => setProjectPhase('preflight')}
                            onKeyDown={(e) => handleProjectPhaseKeyDown(e, 'preflight')}
                            className={`flex-1 min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold leading-tight transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                              projectPhase === 'preflight'
                                ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                                : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                            }`}
                          >
                            {t.phasePreflight}
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={projectPhase === 'live'}
                            tabIndex={projectPhase === 'live' ? 0 : -1}
                            onClick={() => setProjectPhase('live')}
                            onKeyDown={(e) => handleProjectPhaseKeyDown(e, 'live')}
                            className={`flex-1 min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold leading-tight transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                              projectPhase === 'live'
                                ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                                : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                            }`}
                          >
                            {t.phaseLive}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={productPhase === 'discovery'}
                            tabIndex={productPhase === 'discovery' ? 0 : -1}
                            onClick={() => setProductPhase('discovery')}
                            onKeyDown={(e) => handleProductPhaseKeyDown(e, 'discovery')}
                            className={`flex-1 min-h-[44px] px-2 py-2 rounded-md text-xs font-semibold leading-tight transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                              productPhase === 'discovery'
                                ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                                : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                            }`}
                          >
                            {t.phaseDiscovery}
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={productPhase === 'pmf'}
                            tabIndex={productPhase === 'pmf' ? 0 : -1}
                            onClick={() => setProductPhase('pmf')}
                            onKeyDown={(e) => handleProductPhaseKeyDown(e, 'pmf')}
                            className={`flex-[1.35] min-h-[44px] px-2 py-2 rounded-md text-xs font-semibold leading-tight transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                              productPhase === 'pmf'
                                ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                                : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                            }`}
                          >
                            {t.phasePmf}
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={productPhase === 'scale'}
                            tabIndex={productPhase === 'scale' ? 0 : -1}
                            onClick={() => setProductPhase('scale')}
                            onKeyDown={(e) => handleProductPhaseKeyDown(e, 'scale')}
                            className={`flex-1 min-h-[44px] px-2 py-2 rounded-md text-xs font-semibold leading-tight transition-all flex items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-[#4DB2FF] ${
                              productPhase === 'scale'
                                ? 'border border-[#3B82F6]/70 bg-[#172554]/50 text-[#93C5FD] shadow-sm'
                                : 'border border-transparent text-[#8F9BB5] hover:text-[#C9D1E3]'
                            }`}
                          >
                            {t.phaseScale}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-[#8F9BB5] leading-relaxed">
                    {mode === 'project'
                      ? projectPhase === 'preflight'
                        ? t.phasePreflightHelper
                        : t.phaseLiveHelper
                      : productPhase === 'discovery'
                      ? t.phaseDiscoveryHelper
                      : productPhase === 'pmf'
                      ? t.phasePmfHelper
                      : t.phaseScaleHelper}
                  </p>
                </div>
              </div>
            </section>

            {/* QUESTIONNAIRE ACCORDION */}
            <DimensionAccordion
              lang={lang}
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
              onResetScores={handleResetScores}
            />
          </main>

          {/* Secondary Column: Sticky Live Results (440px fixed on desktop) */}
          <aside
            ref={resultsRef}
            className="w-full xl:w-[440px] shrink-0 xl:sticky xl:top-[88px]"
          >
            <LiveResultSidebar
              lang={lang}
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
            {t.footerLeftPrefix}{' '}
            <strong className="text-[#C9D1E3]">{t.footerAuthor}</strong>
            {t.footerLocation}
          </div>
          <div className={`text-[11px] text-[#8F9BB5] ${isRtl ? '' : 'font-mono'}`}>
            {t.footerRight}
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
