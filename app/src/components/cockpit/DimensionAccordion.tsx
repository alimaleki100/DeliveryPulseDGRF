'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  GovernanceMode,
  ProjectScores,
  ProductScores,
  DimensionDef,
  getDimensionsForEvaluation,
} from '@/lib/engine/dual-mode-engine';

interface DimensionAccordionProps {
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
}

export const DimensionAccordion: React.FC<DimensionAccordionProps> = ({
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
}) => {
  const isProject = mode === 'project';
  const dimensions = getDimensionsForEvaluation(mode, phase, activePart);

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

      // Smooth scroll if motion is preferred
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIdx = (optIdx + 1) % options.length;
      handleScoreSelect(dimIdx, options[nextIdx].value);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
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
      ? 'Structural governance'
      : 'Strategic product governance'
    : isPreFlight
    ? 'Baseline commitment risk'
    : isProject
    ? 'Operational delivery'
    : 'Operational traction & flow';

  const part2Label = isPreFlight ? '2 · Scoping' : '2 · Delivery';
  const continueLabel = isPreFlight ? 'Continue to scoping' : 'Continue to delivery';

  return (
    <div className="space-y-6">
      {/* Top Section Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#8F9BB5] font-semibold block mb-1">
              STEP 1 OF 2 · PART {isPart1 ? '1' : '2'} OF 2
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F2F5FB] tracking-tight">
              {headingTitle}
            </h1>
          </div>

          {/* Part Switcher Buttons */}
          <div className="flex items-center gap-2 self-start sm:self-center bg-[#0F1626] p-1 rounded-xl border border-[#24304B]">
            <button
              onClick={() => onPartChange('gov')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isPart1
                  ? 'bg-[#F5B94A] text-[#0A0F1D] shadow-sm'
                  : 'text-[#A7B2CC] hover:text-[#F2F5FB] hover:bg-[#121A2E]'
              }`}
            >
              1 · Governance
            </button>
            <button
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
          Pick the level that best matches your project today. Higher points mean higher risk.
        </p>
      </div>

      {/* Progress Bar & Counter */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-[#8F9BB5] font-mono">
          <span>5 of 5 dimensions answered</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#1B2438] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isPart1 ? 'bg-[#F5B94A]' : 'bg-[#4DB2FF]'
            }`}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      {/* Penalty alert pill if active */}
      {penaltyActive && (
        <div className="p-3.5 rounded-xl bg-[#261214] border border-[#FF8A8A]/50 text-xs text-[#FF8A8A] flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#FF8A8A] animate-pulse shrink-0" />
          <span>
            <strong>Nonlinear penalty active:</strong> {penaltyMessage}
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
            // OPEN DIMENSION PANEL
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
                      className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md shrink-0 ${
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

                  <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#121A2E] text-[#C9D1E3] border border-[#24304B] shrink-0 font-medium">
                    {currentVal} / {dim.weightLabel}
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
                          <span className="text-[10px] font-mono uppercase font-bold text-[#8F9BB5] block mb-1.5">
                            LEVEL {opt.level} · {opt.value} pts {isSelected && '· SELECTED'}
                          </span>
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
                    <div className="pt-3 border-t border-[#24304B] text-xs text-[#C9D1E3] flex items-baseline gap-1.5">
                      <span
                        className={`font-semibold shrink-0 ${
                          isHoverPreview ? 'text-[#4DB2FF]' : 'text-[#8F9BB5]'
                        }`}
                      >
                        {isHoverPreview
                          ? `Criteria for Level ${activePreview.level} (preview):`
                          : `Criteria for Level ${activePreview.level}:`}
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
              className="w-full text-left rounded-card bg-[#0F1626] border border-[#24304B] hover:border-[#2A3550] p-4 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB2FF]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md shrink-0 ${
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
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#121A2E] text-[#C9D1E3] border border-[#24304B]">
                  Level {selectedOption.level} · {currentVal} / {dim.weightLabel.replace(' pts', '')}
                </span>
                <span className="text-xs font-semibold text-[#4DB2FF] hover:underline">
                  Change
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
          Back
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
            See full results
          </button>
        )}
      </div>
    </div>
  );
};
