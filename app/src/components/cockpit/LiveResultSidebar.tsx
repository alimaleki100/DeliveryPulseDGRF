'use client';

import React, { useState } from 'react';
import { DualModeEvaluation } from '@/lib/engine/dual-mode-engine';

interface LiveResultSidebarProps {
  evaluation: DualModeEvaluation;
  onOpenTriAgentModal: () => void;
  isLoadingBrief?: boolean;
}

export const LiveResultSidebar: React.FC<LiveResultSidebarProps> = ({
  evaluation,
  onOpenTriAgentModal,
  isLoadingBrief = false,
}) => {
  const [radarMode, setRadarMode] = useState<'dual' | 'ten-axis'>('dual');

  const {
    totalGov,
    totalDel,
    quadrant,
    dimensionBreakdown,
    immediate72HourReset,
  } = evaluation;

  // Clamped coordinates (0-100)
  const clampedDel = Math.max(0, Math.min(100, totalDel));
  const clampedGov = Math.max(0, Math.min(100, totalGov));

  // SVG 2x2 Matrix Coordinates (viewBox 380x300)
  // X: 40 -> 365 (width = 325, midpoint = 202.5)
  // Y: 15 -> 265 (height = 250, midpoint = 140)
  const markerX = 40 + (clampedDel / 100) * 325;
  const markerY = 265 - (clampedGov / 100) * 250;

  // Radar chart helper points (viewBox 320x290)
  const radarCenterX = 160;
  const radarCenterY = 145;
  const radarRadius = 92;

  const getRadarPoint = (index: number, total: number, percentage: number) => {
    const angle = ((Math.PI * 2) / total) * index - Math.PI / 2;
    const r = (radarRadius * percentage) / 100;
    const x = radarCenterX + r * Math.cos(angle);
    const y = radarCenterY + r * Math.sin(angle);
    return { x, y };
  };

  const govDims = dimensionBreakdown.filter((d) => d.category === 'gov');
  const delDims = dimensionBreakdown.filter((d) => d.category === 'del');

  const govPolygonPath =
    govDims
      .map((item, idx) => {
        const pt = getRadarPoint(idx, govDims.length, Math.max(4, item.normPercent));
        return `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`;
      })
      .join(' ') + ' Z';

  const delPolygonPath =
    delDims
      .map((item, idx) => {
        const pt = getRadarPoint(idx, delDims.length, Math.max(4, item.normPercent));
        return `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`;
      })
      .join(' ') + ' Z';

  const unifiedPolygonPath =
    dimensionBreakdown
      .map((item, idx) => {
        const pt = getRadarPoint(idx, dimensionBreakdown.length, Math.max(4, item.normPercent));
        return `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`;
      })
      .join(' ') + ' Z';

  return (
    <div className="w-full space-y-5">
      {/* 1. LIVE RESULT CARD */}
      <div className="rounded-card bg-[#0F1626] border border-[#24304B] p-5 shadow-2xl">
        {/* Eyebrow & Phase Context Chip */}
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#8F9BB5] font-semibold">
            LIVE RESULT
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#18233A] text-[#93C5FD] border border-[#2B3B60]">
            {evaluation.mode === 'project'
              ? evaluation.phase === 'preflight'
                ? 'Project · Pre-flight'
                : 'Project · In-flight'
              : evaluation.phase === 'discovery'
              ? 'Product · Discovery'
              : evaluation.phase === 'scale'
              ? 'Product · Scale'
              : 'Product · Product-Market Fit'}
          </span>
        </div>

        {/* Quadrant Name Large & Coloured */}
        <div className="flex items-baseline gap-2 mb-4">
          <h2
            className="text-xl sm:text-2xl font-extrabold tracking-tight"
            style={{ color: quadrant.hexColor || '#5EEAD4' }}
          >
            {quadrant.name}
          </h2>
          <span className="text-xs font-mono text-[#8F9BB5]">
            {quadrant.id === 'Q1'
              ? 'Quadrant 1'
              : quadrant.id === 'Q2'
              ? 'Quadrant 2'
              : quadrant.id === 'Q3'
              ? 'Quadrant 3'
              : 'Quadrant 4'}
          </span>
        </div>

        {/* Two Score Tiles Side by Side (THE ONLY PLACE TOTALS ARE SHOWN) */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {/* Governance Tile */}
          <div className="rounded-xl bg-[#221C11] border border-[#3B2E15] p-3">
            <span className="text-xs text-[#F5B94A] font-medium block mb-1">Governance</span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-2xl sm:text-[28px] font-bold text-[#F2F5FB] leading-none">
                {totalGov}
              </span>
              <span className="text-xs text-[#8F9BB5] font-mono">/100</span>
            </div>
          </div>

          {/* Delivery / Scoping Tile */}
          <div className="rounded-xl bg-[#102038] border border-[#1B3252] p-3">
            <span className="text-xs text-[#4DB2FF] font-medium block mb-1">
              {evaluation.mode === 'project' && evaluation.phase === 'preflight' ? 'Scoping' : 'Delivery'}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-2xl sm:text-[28px] font-bold text-[#F2F5FB] leading-none">
                {totalDel}
              </span>
              <span className="text-xs text-[#8F9BB5] font-mono">/100</span>
            </div>
          </div>
        </div>

        {/* SVG 2x2 Matrix */}
        <div className="w-full">
          <svg
            viewBox="0 0 380 300"
            role="img"
            aria-label={`Risk matrix plotting delivery risk ${totalDel} and governance risk ${totalGov} in ${quadrant.name} quadrant`}
            className="w-full h-auto select-none overflow-visible"
          >
            <defs>
              <filter id="live-target-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Matrix Frame Border */}
            <rect
              x="40"
              y="15"
              width="325"
              height="250"
              fill="none"
              stroke="#24304B"
              strokeWidth="1.5"
              rx="6"
            />

            {/* Quadrant Fills */}
            {/* Top-Left: Fragile Governance (Amber) */}
            <rect x="40" y="15" width="162.5" height="125" fill="#261E14" rx="4" />
            {/* Top-Right: Systemic Fragility (Red) */}
            <rect x="202.5" y="15" width="162.5" height="125" fill="#2E1619" rx="4" />
            {/* Bottom-Left: Resilient Equilibrium (Teal) */}
            <rect x="40" y="140" width="162.5" height="125" fill="#102624" rx="4" />
            {/* Bottom-Right: Execution Constraint (Blue) */}
            <rect x="202.5" y="140" width="162.5" height="125" fill="#111D2E" rx="4" />

            {/* Center Dividing Axes (Theta = 50) */}
            <line
              x1="202.5"
              y1="15"
              x2="202.5"
              y2="265"
              stroke="#2A3550"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            <line
              x1="40"
              y1="140"
              x2="365"
              y2="140"
              stroke="#2A3550"
              strokeWidth="1"
              strokeDasharray="3,3"
            />

            {/* Quadrant Labels inside their own corners */}
            <text
              x="50"
              y="32"
              fill="#F5B94A"
              fontSize="11"
              fontWeight="600"
              textAnchor="start"
            >
              Fragile governance
            </text>

            <text
              x="355"
              y="32"
              fill="#FF8A8A"
              fontSize="11"
              fontWeight="600"
              textAnchor="end"
            >
              Systemic fragility
            </text>

            <text
              x="50"
              y="255"
              fill="#5EEAD4"
              fontSize="11"
              fontWeight="600"
              textAnchor="start"
            >
              Resilient equilibrium
            </text>

            <text
              x="355"
              y="255"
              fill="#4DB2FF"
              fontSize="11"
              fontWeight="600"
              textAnchor="end"
            >
              Execution constraint
            </text>

            {/* Axis Titles */}
            {/* Y-Axis: Governance risk → */}
            <text
              x="18"
              y="140"
              fill="#8F9BB5"
              fontSize="10"
              fontFamily="sans-serif"
              textAnchor="middle"
              transform="rotate(-90 18 140)"
            >
              Governance risk →
            </text>

            {/* X-Axis: Delivery / Scoping risk → */}
            <text
              x="202.5"
              y="288"
              fill="#8F9BB5"
              fontSize="10"
              fontFamily="sans-serif"
              textAnchor="middle"
            >
              {evaluation.mode === 'project' && evaluation.phase === 'preflight'
                ? 'Scoping risk →'
                : 'Delivery risk →'}
            </text>

            {/* Plotted User Location Marker */}
            <circle
              cx={markerX}
              cy={markerY}
              r="7"
              fill="#5EEAD4"
              fillOpacity="0.25"
              className="animate-ping"
              style={{ transformOrigin: `${markerX}px ${markerY}px` }}
            />
            <circle
              cx={markerX}
              cy={markerY}
              r="5"
              fill="#5EEAD4"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              filter="url(#live-target-glow)"
            />

            {/* Marker Label: "You: XX / YY" */}
            <text
              x={markerX > 280 ? markerX - 10 : markerX + 10}
              y={markerY + 4}
              textAnchor={markerX > 280 ? 'end' : 'start'}
              fill="#F2F5FB"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              You: {totalDel} / {totalGov}
            </text>
          </svg>
        </div>
      </div>

      {/* 2. 10-AXIS LIVE NORMALIZED RADAR CARD (No Score / Progress Bars) */}
      <div className="rounded-card bg-[#0F1626] border border-[#24304B] p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#8F9BB5] font-semibold">
            10-AXIS LIVE NORMALIZED RADAR
          </span>

          {/* Toggle: Dual Layer | 10-Axis */}
          <div className="flex items-center bg-[#121A2E] p-0.5 rounded-lg border border-[#24304B] shrink-0">
            <button
              type="button"
              onClick={() => setRadarMode('dual')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                radarMode === 'dual'
                  ? 'bg-[#24304B] text-[#F2F5FB]'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              Dual Layer
            </button>
            <button
              type="button"
              onClick={() => setRadarMode('ten-axis')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                radarMode === 'ten-axis'
                  ? 'bg-[#24304B] text-[#F2F5FB]'
                  : 'text-[#8F9BB5] hover:text-[#C9D1E3]'
              }`}
            >
              10-Axis
            </button>
          </div>
        </div>

        {/* SVG Radar Visualization */}
        <div className="w-full flex flex-col items-center">
          <svg
            viewBox="0 0 320 290"
            role="img"
            aria-label={`10-Axis normalized risk radar showing governance ${totalGov} and delivery ${totalDel}`}
            className="w-full max-w-[300px] h-auto select-none overflow-visible"
          >
            {/* Concentric Reference Rings at 25%, 50%, 75%, 100% */}
            {[25, 50, 75, 100].map((ring) => {
              const r = (radarRadius * ring) / 100;
              const isThreshold = ring === 50;
              return (
                <g key={ring}>
                  <circle
                    cx={radarCenterX}
                    cy={radarCenterY}
                    r={r}
                    fill="none"
                    stroke={isThreshold ? '#6366F1' : '#24304B'}
                    strokeWidth={isThreshold ? '1.2' : '1'}
                    strokeDasharray={ring < 100 ? '2,2' : undefined}
                    strokeOpacity={isThreshold ? '0.8' : '0.85'}
                  />
                  {ring < 100 && (
                    <text
                      x={radarCenterX + 3}
                      y={radarCenterY - r + 3}
                      fill="#8F9BB5"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {ring}%
                    </text>
                  )}
                </g>
              );
            })}

            {radarMode === 'dual' ? (
              <>
                {/* 5 Paired Spokes (Gov / Del) */}
                {govDims.map((d, i) => {
                  const ptOuter = getRadarPoint(i, govDims.length, 100);
                  const ptLabel = getRadarPoint(i, govDims.length, 122);
                  const delCode = delDims[i]?.code || '';
                  return (
                    <g key={d.code}>
                      <line
                        x1={radarCenterX}
                        y1={radarCenterY}
                        x2={ptOuter.x}
                        y2={ptOuter.y}
                        stroke="#24304B"
                        strokeWidth="1"
                      />
                      <text
                        x={ptLabel.x}
                        y={ptLabel.y + 4}
                        fill="#C9D1E3"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        textAnchor="middle"
                      >
                        {d.code}/{delCode}
                      </text>
                    </g>
                  );
                })}

                {/* Governance Polygon (Amber) */}
                <path
                  d={govPolygonPath}
                  fill="#F5B94A"
                  fillOpacity="0.22"
                  stroke="#F5B94A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Delivery / Scoping Polygon (Cyan) */}
                <path
                  d={delPolygonPath}
                  fill="#4DB2FF"
                  fillOpacity="0.22"
                  stroke="#4DB2FF"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Vertex Dots */}
                {govDims.map((d, i) => {
                  const pt = getRadarPoint(i, govDims.length, Math.max(4, d.normPercent));
                  return (
                    <circle
                      key={`gov-dot-${d.code}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.2"
                      fill="#F5B94A"
                      stroke="#0F1626"
                      strokeWidth="1.2"
                    />
                  );
                })}
                {delDims.map((d, i) => {
                  const pt = getRadarPoint(i, delDims.length, Math.max(4, d.normPercent));
                  return (
                    <circle
                      key={`del-dot-${d.code}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.2"
                      fill="#4DB2FF"
                      stroke="#0F1626"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </>
            ) : (
              <>
                {/* 10 Individual Axis Spokes */}
                {dimensionBreakdown.map((d, i) => {
                  const ptOuter = getRadarPoint(i, dimensionBreakdown.length, 100);
                  const ptLabel = getRadarPoint(i, dimensionBreakdown.length, 120);
                  return (
                    <g key={`${d.category}-${d.code}`}>
                      <line
                        x1={radarCenterX}
                        y1={radarCenterY}
                        x2={ptOuter.x}
                        y2={ptOuter.y}
                        stroke="#24304B"
                        strokeWidth="1"
                      />
                      <text
                        x={ptLabel.x}
                        y={ptLabel.y + 4}
                        fill={d.category === 'gov' ? '#F5B94A' : '#4DB2FF'}
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        textAnchor="middle"
                      >
                        {d.code}
                      </text>
                    </g>
                  );
                })}

                {/* Unified 10-Axis Polygon */}
                <path
                  d={unifiedPolygonPath}
                  fill="#6366F1"
                  fillOpacity="0.22"
                  stroke="#818CF8"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Color-Coded 10-Axis Vertex Dots */}
                {dimensionBreakdown.map((d, i) => {
                  const pt = getRadarPoint(i, dimensionBreakdown.length, Math.max(4, d.normPercent));
                  return (
                    <circle
                      key={`uni-dot-${d.category}-${d.code}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.2"
                      fill={d.category === 'gov' ? '#F5B94A' : '#4DB2FF'}
                      stroke="#0F1626"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </>
            )}
          </svg>

          {/* Crisp Numeric Score Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-3 pt-3 border-t border-[#24304B] w-full">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#221C11] border border-[#3B2E15] text-[11px] font-mono text-[#F5B94A] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#F5B94A]" />
              Gov: {totalGov}/100
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#102038] border border-[#1B3252] text-[11px] font-mono text-[#4DB2FF] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#4DB2FF]" />
              {evaluation.mode === 'project' && evaluation.phase === 'preflight' ? 'Scoping' : 'Del'}: {totalDel}/100
            </span>
          </div>
        </div>
      </div>

      {/* 3. 72-HOUR RESET DIRECTIVE CARD */}
      <div className="rounded-card bg-[#0F1626] border border-[#24304B] p-5 shadow-2xl">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#8F9BB5] font-semibold block mb-2">
          72-HOUR RESET DIRECTIVE
        </span>

        {/* Do Now Block */}
        <div className="mb-3">
          <span className="text-xs font-bold text-[#F5B94A] block mb-1">Do now</span>
          <p className="text-xs sm:text-sm font-bold text-[#F2F5FB] leading-snug">
            {immediate72HourReset.action}
          </p>
        </div>

        {/* Deliver within 72 hours Block */}
        <div className="mb-4">
          <span className="text-xs font-bold text-[#4DB2FF] block mb-1">
            Deliver within 72 hours
          </span>
          <p className="text-xs text-[#C9D1E3] leading-relaxed">
            {immediate72HourReset.deliverable}
          </p>
        </div>

        {/* Primary Action Button */}
        <button
          type="button"
          onClick={onOpenTriAgentModal}
          disabled={isLoadingBrief}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-btn bg-[#3B4BD8] hover:bg-[#4E5EEB] text-white font-semibold text-xs shadow-lg shadow-[#3B4BD8]/25 transition-all disabled:opacity-50"
        >
          {isLoadingBrief ? 'Consulting advisory squad...' : 'Open AI advisory squad'}
        </button>
      </div>
    </div>
  );
};
