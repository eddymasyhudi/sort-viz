import React from 'react';
import { AlgorithmKey } from '../types/sorting';
import { ALGORITHMS } from '../data/algorithmsData';
import { Sparkles, BookOpen } from 'lucide-react';

interface TopNavProps {
  currentAlgorithm: AlgorithmKey;
  onSelectAlgorithm: (key: AlgorithmKey) => void;
  onOpenGuide: () => void;
  onOpenCustomArray: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentAlgorithm,
  onSelectAlgorithm,
  onOpenGuide,
  onOpenCustomArray,
}) => {
  const algorithmsList: AlgorithmKey[] = ['bubble', 'selection', 'insertion', 'quick', 'merge'];

  return (
    <header className="w-full border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Zone 1: Single text element Brand wordmark */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white font-bold text-base">
            S
          </div>
          <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
            SortViz <span className="text-cyan-400 font-medium">Studio</span>
          </span>
        </div>

        {/* Zone 2: Algorithm switcher buttons/tabs */}
        <nav className="flex items-center gap-1.5 p-1 bg-slate-950/70 rounded-xl border border-slate-800/80 overflow-x-auto max-w-full">
          {algorithmsList.map((key) => {
            const isSelected = currentAlgorithm === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectAlgorithm(key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {ALGORITHMS[key].name}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1-2 Primary actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCustomArray}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg border border-slate-700/60 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5"
            title="Masukkan susunan angka sendiri"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Input Kustom</span>
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-slate-100 hover:bg-white rounded-lg shadow-sm transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Panduan Teori</span>
          </button>
        </div>
      </div>
    </header>
  );
};
