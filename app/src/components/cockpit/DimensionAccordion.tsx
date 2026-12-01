'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  GovernanceMode,
  ProjectScores,
  ProductScores,
  getDimensionsForEvaluation,
} from '@/lib/engine/dual-mode-engine';
import { Lang, UI_COPY, localizeDimension } from '@/lib/i18n/dgrf-i18n';

interface DimensionAccordionProps {
  lang?: Lang;
  mode: GovernanceMode;
  phase: string;
  activePart: 'gov' | 'del';
  onPartChange: (part: 'gov' | 'del') => void;
  projectScores: ProjectScores;
  productScores: ProductScores;
  onProjectScoreChange: (key: keyof ProjectScores, val: any) => void;
  onProductScoreChange: (key: keyof ProductScores, val: any) => void;
  penaltyActive: boolean;
  penaltyMessage: string | null;
  onSeeFullResults?: () => void;
  onResetScores?: () => void;
}

export const DimensionAccordion: React.FC<DimensionAccordionProps> = ({
  lang = 'en',
  mode,
  phase,
  activePart,
  onPartChange,
  projectScores,
  productScores,
  onProjectScoreChange,
  onProductScoreChange,
  penaltyActive,
  penaltyMessage,
  onSeeFullResults,
  onResetScores,
}) => {
  const t = UI_COPY[lang];
  const isRtl = lang === 'fa';
  const isProject = mode === 'project';
  const rawDimensions = getDimensionsForEvaluation(mode, phase, activePart);
  const dimensions = rawDimensions.map((d) => localizeDimension(d, mode, phase, lang));

  // Active open dimension code (default to first dimension)
  const [openCode, setOpenCode] = useState<string>(dimensions[0]?.code || 'D1');
  const [hoveredLevel, setHoveredLevel] = useState<number | null>(null);
  const dimensionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Reset open dimension to first when switching parts
  useEffect(() => {
    if (dimensions.length > 0) {
      setOpenCode(dimensions[0].code);
      setHoveredLevel(null);
    }
  }, [activePart, mode, phase]);

  useEffect(() => {
    setHoveredLevel(null);
  }, [openCode]);

  // Score keys mapped to the 5 dimensions
  const isPreFlight = isProject && phase === 'preflight';
  const projectGovKeys: (keyof ProjectScores)[] = ['d1', 'd2', 'd3', 'd4', 'd5'];
  const projectDelKeys: (keyof ProjectScores)[] = isPreFlight
    ? ['p1', 'p2', 'p3', 'p4', 'p5']
    : ['o1', 'o2', 'o3', 'o4', 'o5'];
  const productGovKeys: (keyof ProductScores)[] = ['g1', 'g2', 'g3', 'g4', 'g5'];
  const productDelKeys: (keyof ProductScores)[] = ['p1', 'p2', 'p3', 'p4', 'p5'];

  const getScoreValue = (idx: number): number => {
    if (isProject) {
      return activePart === 'gov'
        ? (projectScores[projectGovKeys[idx]] as number)
        : (projectScores[projectDelKeys[idx]] as number);
    } else {
      return activePart === 'gov'
        ? (productScores[productGovKeys[idx]] as number)
        : (productScores[productDelKeys[idx]] as number);
    }
  };

  const handleScoreSelect = (idx: number, val: number) => {
    if (isProject) {
      if (activePart === 'gov') {
        onProjectScoreChange(projectGovKeys[idx], val);
      } else {
        onProjectScoreChange(projectDelKeys[idx], val);
      }
    } else {
      if (activePart === 'gov') {
        onProductScoreChange(productGovKeys[idx], val);
      } else {
        onProductScoreChange(productDelKeys[idx], val);
      }
    }

    // Auto-advance to next dimension if not at the end
    if (idx < dimensions.length - 1) {
      const nextCode = dimensions[idx + 1].code;
      setOpenCode(nextCode);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        setTimeout(() => {
          const el = dimensionRefs.current[nextCode];
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 100);
      }
    }
  };

  // Keyboard navigation for option cards (arrow keys within radiogroup)
  const handleKeyDown = (
    e: React.KeyboardEvent,
    dimIdx: number,
    optIdx: number,
    options: any[]
  ) => {
    let nextIdx = optIdx;
    const forwardKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const backwardKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === forwardKey || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIdx = (optIdx + 1) % options.length;
      handleScoreSelect(dimIdx, options[nextIdx].value);
    } else if (e.key === backwardKey || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIdx = (optIdx - 1 + options.length) % options.length;
      handleScoreSelect(dimIdx, options[nextIdx].value);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleScoreSelect(dimIdx, options[optIdx].value);
    }
  };

  const isPart1 = activePart === 'gov';
  const headingTitle = isPart1
    ? isProject
      ? t.part1ProjectTitle
      : t.part1ProductTitle
    : isPreFlight
    ? t.part2PreflightTitle
    : isProject
    ? t.part2LiveTitle
    : t.part2ProductTitle;

  const part2Label = isPreFlight ? t.part2ScopingTab : t.part2DeliveryTab;
  const continueLabel = isPreFlight ? t.continueScopingBtn : t.continueDeliveryBtn;

  return (
    <div className="space-y-6">
      {/* Top Section Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <div>
            <span
              className={`text-[11px] uppercase text-[#8F9BB5] font-semibold block mb-1 ${
                isRtl ? '' : 'font-mono tracking-wider'
              }`}
            >
              {isPart1 ? t.stepPart1Eyebrow : t.stepPart2Eyebrow}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F2F5FB] tracking-tight">
              {headingTitle}
            </h1>
          </div>

          {/* Part Switcher Buttons */}
          <div className="flex items-center gap-2 self-start sm:self-center bg-[#0F1626] p-1 rounded-xl border border-[#24304B]">
            <button
              type="button"
              onClick={() => onPartChange('gov')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isPart1
                  ? 'bg-[#F5B94A] text-[#0A0F1D] shadow-sm'
                  : 'text-[#A7B2CC] hover:text-[#F2F5FB] hover:bg-[#121A2E]'
              }`}
            >
              {t.part1Tab}
            </button>
            <button
              type="button"
              onClick={() => onPartChange('del')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                !isPart1
                  ? 'bg-[#4DB2FF] text-[#0A0F1D] shadow-sm'
                  : 'text-[#A7B2CC] hover:text-[#F2F5FB] hover:bg-[#121A2E]'
              }`}
            >
              {part2Label}
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#A7B2CC]">
          {t.questionnaireSubtitle}
        </p>
      </div>

      {/* Answered Counter & Reset */}
      <div className="flex items-center justify-between text-xs text-[#8F9BB5]">
        <span className={isRtl ? '' : 'font-mono'}>{t.answeredCount}</span>
        {onResetScores && (
          <button
            type="button"
            onClick={onResetScores}
            className="text-xs font-semibold text-[#8F9BB5] hover:text-[#F2F5FB] transition-colors underline underline-offset-2"
          >
            {t.resetScoresBtn}
          </button>
        )}
      </div>

      {/* Penalty alert pill if active */}
      {penaltyActive && (
        <div className="p-3.5 rounded-xl bg-[#261214] border border-[#FF8A8A]/50 border-s-4 border-s-[#FF8A8A] text-xs text-[#FF8A8A] flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#FF8A8A] animate-pulse shrink-0" />
          <span>
            <strong>{t.penaltyPrefix}</strong> {penaltyMessage}
          </span>
        </div>
      )}

      {/* Accordion of 5 Dimensions */}
      <div className="space-y-3.5">
        {dimensions.map((dim, idx) => {
          const isOpen = openCode === dim.code;
          const currentVal = getScoreValue(idx);
          const selectedOption = dim.options.find((o) => o.value === currentVal) || dim.options[0];

          if (isOpen) {
            return (
              <div
                key={dim.code}
                ref={(el) => {
                  dimensionRefs.current[dim.code] = el;
                }}
                className="rounded-card bg-[#0F1626] border-2 border-[#4DB2FF] p-5 shadow-2xl transition-all duration-200"
              >
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      dir="ltr"
                      className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-ltr ${
                        isPart1 ? 'bg-[#F5B94A] text-[#0A0F1D]' : 'bg-[#4DB2FF] text-[#0A0F1D]'
                      }`}
                    >
                      {dim.code}
                    </span>
                    <div>
                      <h3 className="font-bold text-base text-[#F2F5FB] leading-snug">
                        {dim.name}
                      </h3>
                      <p className="text-xs text-[#A7B2CC] mt-0.5">{dim.focusArea}</p>
                    </div>
                  </div>

                  <span
                    dir="ltr"
                    className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#121A2E] text-[#C9D1E3] border border-[#24304B] shrink-0 font-medium tabular-ltr"
                  >
                    {currentVal} / {dim.maxPoints}
                  </span>
                </div>

                {/* Grid of 4 Option Cards */}
                <div
                  role="radiogroup"
                  aria-label={dim.name}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4"
                  onMouseLeave={() => setHoveredLevel(null)}
                >
                  {dim.options.map((opt, optIdx) => {
                    const isSelected = currentVal === opt.value;

                    return (
                      <div
                        key={opt.value}
                        role="radio"
                        aria-checked={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        title={opt.criteria}
                        onMouseEnter={() => setHoveredLevel(opt.level)}
                        onFocus={() => setHoveredLevel(opt.level)}
                        onBlur={() => setHoveredLevel(null)}
                        onClick={() => handleScoreSelect(idx, opt.value)}
                        onKeyDown={(e) => handleKeyDown(e, idx, optIdx, dim.options)}
                        className={`cursor-pointer rounded-option p-3.5 border transition-all duration-150 flex flex-col justify-between select-none ${
                          isSelected
                            ? 'border-2 border-[#4DB2FF] bg-[#12233F] text-[#F2F5FB] shadow-lg shadow-[#4DB2FF]/10'
                            : 'border-[#24304B] bg-[#121A2E] text-[#C9D1E3] hover:border-[#2A3550] hover:bg-[#16213B]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-[#8F9BB5] mb-1.5">
                            <span className={isRtl ? '' : 'font-mono uppercase'}>
                              {t.levelPrefix} {opt.level}
                              {isSelected ? ` · ${t.selectedTag}` : ''}
                            </span>
                            <span dir="ltr" className="font-mono tabular-ltr text-[#A7B2CC]">
                              {opt.value} {isRtl ? '' : t.ptsUnit}
                            </span>
                          </div>
                          <h4 className="font-bold text-xs text-[#F2F5FB] leading-snug mb-1">
                            {opt.label}
                          </h4>
                          <p className="text-[11px] text-[#A7B2CC] leading-relaxed">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Hover / Selected Criteria Evidence Line */}
                {(() => {
                  const activePreview =
                    hoveredLevel !== null
                      ? dim.options.find((o) => o.level === hoveredLevel) || selectedOption
                      : selectedOption;
                  const isHoverPreview =
                    hoveredLevel !== null && activePreview.level !== selectedOption.level;
                  return (
                    <div className="pt-3 border-t border-[#24304B] text-xs text-[#C9D1E3] flex items-baseline gap-1.5 leading-relaxed">
                      <span
                        className={`font-semibold shrink-0 ${
                          isHoverPreview ? 'text-[#4DB2FF]' : 'text-[#8F9BB5]'
                        }`}
                      >
                        {isHoverPreview
                          ? t.criteriaPreviewLabel(activePreview.level)
                          : t.criteriaSelectedLabel(activePreview.level)}
                      </span>
                      <span>{activePreview.criteria}</span>
                    </div>
                  );
                })()}
              </div>
            );
          }

          // COLLAPSED DIMENSION ROW
          return (
            <button
              key={dim.code}
              type="button"
              aria-expanded={false}
              onClick={() => setOpenCode(dim.code)}
              className="w-full text-start rounded-card bg-[#0F1626] border border-[#24304B] hover:border-[#2A3550] p-4 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB2FF]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  dir="ltr"
                  className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md shrink-0 tabular-ltr ${
                    isPart1 ? 'bg-[#F5B94A]/20 text-[#F5B94A]' : 'bg-[#4DB2FF]/20 text-[#4DB2FF]'
                  }`}
                >
                  {dim.code}
                </span>
                <span className="font-bold text-sm text-[#F2F5FB] truncate group-hover:text-white">
                  {dim.name}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#121A2E] text-[#C9D1E3] border border-[#24304B] flex items-center gap-1.5">
                  <span>
                    {t.levelPrefix} {selectedOption.level}
                  </span>
                  <span>·</span>
                  <span dir="ltr" className="font-mono tabular-ltr">
                    {currentVal} / {dim.maxPoints}
                  </span>
                </span>
                <span className="text-xs font-semibold text-[#4DB2FF] hover:underline">
                  {t.changeBtn}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation Footer Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-[#24304B]">
        <button
          type="button"
          onClick={() => {
            if (!isPart1) {
              onPartChange('gov');
            }
          }}
          className={`px-5 py-2.5 rounded-btn border text-xs font-semibold transition-colors ${
            !isPart1
              ? 'border-[#24304B] bg-[#0F1626] text-[#C9D1E3] hover:bg-[#121A2E] hover:text-[#F2F5FB]'
              : 'border-[#24304B]/50 bg-[#0F1626]/50 text-[#8F9BB5] cursor-not-allowed opacity-50'
          }`}
          disabled={isPart1}
        >
          {t.backBtn}
        </button>

        {isPart1 ? (
          <button
            type="button"
            onClick={() => onPartChange('del')}
            className="px-5 py-2.5 rounded-btn bg-[#3B4BD8] hover:bg-[#4E5EEB] text-white text-xs font-semibold shadow-lg shadow-[#3B4BD8]/25 transition-all"
          >
            {continueLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (onSeeFullResults) onSeeFullResults();
            }}
            className="px-5 py-2.5 rounded-btn bg-[#3B4BD8] hover:bg-[#4E5EEB] text-white text-xs font-semibold shadow-lg shadow-[#3B4BD8]/25 transition-all"
          >
            {t.seeFullResultsBtn}
          </button>
        )}
      </div>
    </div>
  );
};
