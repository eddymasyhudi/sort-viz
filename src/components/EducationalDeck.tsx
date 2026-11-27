import React, { useState } from 'react';
import { Step, AlgorithmKey } from '../types/sorting';
import { ALGORITHMS } from '../data/algorithmsData';
import {
  MessageSquare,
  Activity,
  Layers,
  Clock,
  HardDrive,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface EducationalDeckProps {
  currentStep: Step;
  algorithmKey: AlgorithmKey;
  stepIndex: number;
  totalSteps: number;
}

export const EducationalDeck: React.FC<EducationalDeckProps> = ({
  currentStep,
  algorithmKey,
  stepIndex,
  totalSteps,
}) => {
  const [showFullTheory, setShowFullTheory] = useState(false);
  const algo = ALGORITHMS[algorithmKey];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Real-Time Step Explanation Log Banner */}
      <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Penjelasan Langkah Aktif (Edukasi Real-Time)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Langkah {stepIndex} dari {Math.max(0, totalSteps - 1)}
          </span>
        </div>

        {/* Live Natural Indonesian Explanation Callout */}
        <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80 text-sm text-slate-200 leading-relaxed font-sans flex items-start gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mt-1.5 shrink-0 animate-pulse" />
          <div className="flex-1">
            <p className="font-medium text-slate-100">{currentStep.explanation}</p>
          </div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-800/80 text-xs">
          <div className="flex flex-col gap-0.5 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
            <span className="text-slate-400">Total Perbandingan</span>
            <span className="text-base font-mono font-bold text-amber-300">
              {currentStep.comparisonsCount}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
            <span className="text-slate-400">Total Pertukaran/Geser</span>
            <span className="text-base font-mono font-bold text-rose-400">
              {currentStep.swapsCount}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
            <span className="text-slate-400">Elemen Terurut Final</span>
            <span className="text-base font-mono font-bold text-emerald-400">
              {currentStep.sortedIndices.length} / {currentStep.array.length}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
            <span className="text-slate-400">Kategori Metode</span>
            <span className="text-xs font-mono font-semibold text-cyan-300 truncate">
              {algo.complexity.method}
            </span>
          </div>
        </div>
      </div>

      {/* Complexity & Theory Overview Card */}
      <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>{algo.name}</span>
              <span className="text-xs font-normal text-slate-400">· {algo.tagline}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowFullTheory(!showFullTheory)}
            className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{showFullTheory ? 'Tutup Detail' : 'Pelajari Detail'}</span>
            {showFullTheory ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Complexity Grid (Best, Average, Worst, Space, Stability) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 flex flex-col">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="w-3 h-3 text-cyan-400" />
              <span>Waktu Terbaik</span>
            </div>
            <span className="text-sm font-mono font-bold text-emerald-400 mt-1">
              {algo.complexity.timeBest}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 flex flex-col">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Activity className="w-3 h-3 text-amber-400" />
              <span>Waktu Rata-rata</span>
            </div>
            <span className="text-sm font-mono font-bold text-amber-300 mt-1">
              {algo.complexity.timeAvg}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 flex flex-col">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="w-3 h-3 text-rose-400" />
              <span>Waktu Terburuk</span>
            </div>
            <span className="text-sm font-mono font-bold text-rose-400 mt-1">
              {algo.complexity.timeWorst}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 flex flex-col">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <HardDrive className="w-3 h-3 text-blue-400" />
              <span>Kompleksitas Ruang</span>
            </div>
            <span className="text-sm font-mono font-bold text-cyan-300 mt-1">
              {algo.complexity.space}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 flex flex-col col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <ShieldCheck className="w-3 h-3 text-violet-400" />
              <span>Stabilitas (Stability)</span>
            </div>
            <span
              className={`text-sm font-semibold mt-1 ${
                algo.complexity.stable ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {algo.complexity.stable ? 'Stabil (Stable)' : 'Tidak Stabil'}
            </span>
          </div>
        </div>

        {/* Expanded Educational Content */}
        {showFullTheory && (
          <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col gap-3 text-sm text-slate-300">
            <p className="leading-relaxed">{algo.description}</p>
            <div>
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-2">
                Mekanisme & Tahapan Eksekusi:
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {algo.howItWorks.map((stepDesc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold shrink-0">{idx + 1}.</span>
                    <span>{stepDesc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
