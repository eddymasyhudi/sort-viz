import React from 'react';
import { Step } from '../types/sorting';

interface VisualizerCanvasProps {
  currentStep: Step;
  maxVal: number;
}

export const VisualizerCanvas: React.FC<VisualizerCanvasProps> = ({ currentStep, maxVal }) => {
  const {
    array,
    comparingIndices,
    swappingIndices,
    sortedIndices,
    specialIndices = {},
  } = currentStep;

  const count = array.length;
  const showLabels = count <= 30;
  const showIndices = count <= 40;

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-6 flex flex-col justify-between shadow-xl">
      {/* Canvas Top Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-800/80 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-200">
            Total Batang Data: <span className="text-cyan-400 font-mono font-bold">{count}</span>
          </span>
          <span aria-hidden="true" className="text-slate-700">·</span>
          <span>
            Rentang Nilai: <span className="font-mono text-slate-300">5 – {maxVal}</span>
          </span>
        </div>

        {/* Status Activity Badge */}
        <div className="flex items-center gap-2">
          {swappingIndices.length > 0 ? (
            <div className="flex items-center gap-1.5 text-rose-400 font-medium font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>PERTUKARAN / PENYISIPAN</span>
            </div>
          ) : comparingIndices.length > 0 ? (
            <div className="flex items-center gap-1.5 text-amber-300 font-medium font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>MEMBANDINGKAN ELEMEN</span>
            </div>
          ) : sortedIndices.length === count ? (
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>TERURUT SEMPURNA</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              <span>SIAP / JEDA</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Bars Canvas Area */}
      <div className="relative w-full h-72 sm:h-80 md:h-96 flex items-end justify-center gap-1 sm:gap-1.5 px-2 pt-6 pb-2 overflow-hidden select-none">
        {array.map((value, idx) => {
          const isComparing = comparingIndices.includes(idx);
          const isSwapping = swappingIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);
          const specialTag = specialIndices[idx];

          // Compute height percentage with a minimum of 8% for visibility
          const heightPct = Math.max(8, Math.round((value / maxVal) * 100));

          // Determine color & visual styles
          let barBg = 'bg-sky-500 hover:bg-sky-400';
          let textColor = 'text-white';
          let transformClass = '';
          let borderRing = '';

          if (isSwapping) {
            barBg = 'bg-rose-500 shadow-lg shadow-rose-500/40';
            textColor = 'text-white';
            transformClass = 'scale-105 z-20';
            borderRing = 'ring-2 ring-rose-300';
          } else if (isComparing) {
            barBg = 'bg-amber-400 shadow-lg shadow-amber-400/30';
            textColor = 'text-amber-950 font-bold';
            transformClass = 'scale-105 z-10';
            borderRing = 'ring-2 ring-amber-200';
          } else if (specialTag) {
            barBg = 'bg-purple-500 shadow-md shadow-purple-500/30';
            textColor = 'text-white';
            borderRing = 'ring-2 ring-purple-300';
          } else if (isSorted) {
            barBg = 'bg-emerald-500';
            textColor = 'text-white';
          }

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center justify-end h-full group relative transition-all duration-150"
              style={{ minWidth: count > 40 ? '4px' : '8px', maxWidth: '44px' }}
            >
              {/* Special Tag Indicator on top of bar (e.g. MIN, PIVOT, KEY) */}
              {specialTag && (
                <div className="absolute -top-7 z-30 pointer-events-none whitespace-nowrap bg-purple-900/90 text-purple-200 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-purple-500/50 shadow">
                  {specialTag}
                </div>
              )}

              {/* Bar element with proportional height */}
              <div
                className={`w-full rounded-t-md transition-[height,background-color] duration-150 ease-out flex flex-col items-center justify-between pb-1 pt-1.5 ${barBg} ${transformClass} ${borderRing}`}
                style={{ height: `${heightPct}%` }}
              >
                {/* Number inside bar when visible and bar is tall enough */}
                {showLabels && heightPct >= 20 ? (
                  <span className={`text-[11px] font-mono leading-none font-semibold ${textColor}`}>
                    {value}
                  </span>
                ) : null}

                {/* Extra value tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-slate-950 text-slate-100 text-xs font-mono font-semibold px-2 py-1 rounded shadow-lg border border-slate-700 pointer-events-none z-30 whitespace-nowrap">
                  Index [{idx}]: {value}
                </div>
              </div>

              {/* Index number below the bar */}
              {showIndices && (
                <span className="text-[10px] font-mono text-slate-500 mt-1 select-none">
                  {idx}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Visual Color Legend */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-sky-500 inline-block" />
          <span className="text-slate-300">Belum Terurut</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-amber-400 inline-block" />
          <span className="text-slate-300">Membandingkan (Comparing)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-rose-500 inline-block" />
          <span className="text-slate-300">Menukar / Menggeser (Swapping)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
          <span className="text-slate-300">Posisi Terurut (Sorted)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-purple-500 inline-block" />
          <span className="text-slate-300">Penanda Khusus (Pivot / Min / Key)</span>
        </div>
      </div>
    </div>
  );
};
