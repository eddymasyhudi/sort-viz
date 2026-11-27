import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Shuffle,
  Sliders,
  Gauge,
} from 'lucide-react';
import { ArrayPreset } from '../types/sorting';

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentStepIndex: number;
  totalSteps: number;
  arraySize: number;
  speedMs: number;
  currentPreset: ArrayPreset;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onJumpToEnd: () => void;
  onSeek: (stepIndex: number) => void;
  onChangeArraySize: (size: number) => void;
  onChangeSpeed: (ms: number) => void;
  onGeneratePreset: (preset: ArrayPreset) => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  currentStepIndex,
  totalSteps,
  arraySize,
  speedMs,
  currentPreset,
  onTogglePlay,
  onStepForward,
  onStepBackward,
  onReset,
  onJumpToEnd,
  onSeek,
  onChangeArraySize,
  onChangeSpeed,
  onGeneratePreset,
}) => {
  const isAtStart = currentStepIndex === 0;
  const isAtEnd = currentStepIndex >= totalSteps - 1;

  // Compute speed label
  const getSpeedLabel = (ms: number) => {
    if (ms >= 700) return '0.25x (Lambat)';
    if (ms >= 350) return '0.5x (Santai)';
    if (ms >= 150) return '1x (Normal)';
    if (ms >= 60) return '2x (Cepat)';
    return '4x (Kilat)';
  };

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 flex flex-col gap-4 shadow-xl">
      {/* Top Row: Playback Buttons & Timeline Scrubber */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Main Transport Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Reset */}
          <button
            type="button"
            onClick={onReset}
            disabled={isAtStart && !isPlaying}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            title="Reset ke Langkah Awal"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Step Backward */}
          <button
            type="button"
            onClick={onStepBackward}
            disabled={isAtStart || isPlaying}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1"
            title="Satu Langkah Mundur (Step Backward)"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-xs hidden sm:inline font-medium">Mundur</span>
          </button>

          {/* Play / Pause Primary Button */}
          <button
            type="button"
            onClick={onTogglePlay}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-lg ${
              isPlaying
                ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 shadow-amber-400/20'
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/25'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Jeda (Pause)</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>{isAtEnd ? 'Ulangi (Play)' : 'Mulai (Play)'}</span>
              </>
            )}
          </button>

          {/* Step Forward */}
          <button
            type="button"
            onClick={onStepForward}
            disabled={isAtEnd || isPlaying}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1"
            title="Satu Langkah Maju (Step Forward)"
          >
            <span className="text-xs hidden sm:inline font-medium">Maju</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Jump to Finish */}
          <button
            type="button"
            onClick={onJumpToEnd}
            disabled={isAtEnd || isPlaying}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            title="Langsung ke Hasil Akhir"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        {/* Timeline Scrubber */}
        <div className="w-full md:w-auto flex-1 flex items-center gap-3 bg-slate-950/60 px-3.5 py-2 rounded-xl border border-slate-800/80">
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            Langkah: <span className="text-cyan-400 font-bold">{currentStepIndex}</span> / {Math.max(0, totalSteps - 1)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={currentStepIndex}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            {totalSteps > 1 ? `${Math.round((currentStepIndex / (totalSteps - 1)) * 100)}%` : '0%'}
          </span>
        </div>
      </div>

      {/* Bottom Row: Presets & Param Sliders */}
      <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Preset Selector */}
        <div className="md:col-span-6 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-400 font-medium mr-1 flex items-center gap-1">
            <Shuffle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Preset Array:</span>
          </span>
          <button
            type="button"
            onClick={() => onGeneratePreset('random')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              currentPreset === 'random'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-800/70 text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            Acak
          </button>
          <button
            type="button"
            onClick={() => onGeneratePreset('nearly_sorted')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              currentPreset === 'nearly_sorted'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-800/70 text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            Hampir Terurut
          </button>
          <button
            type="button"
            onClick={() => onGeneratePreset('reversed')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              currentPreset === 'reversed'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-800/70 text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            Terbalik (Worst Case)
          </button>
          <button
            type="button"
            onClick={() => onGeneratePreset('few_unique')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              currentPreset === 'few_unique'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-800/70 text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            Sedikit Unik
          </button>
        </div>

        {/* Sliders: Array Size & Speed */}
        <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Array Size Slider */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Sliders className="w-3 h-3 text-cyan-400" />
                Ukuran Array
              </span>
              <span className="font-mono text-cyan-300 font-bold">{arraySize} elemen</span>
            </div>
            <input
              type="range"
              min={6}
              max={50}
              value={arraySize}
              onChange={(e) => onChangeArraySize(Number(e.target.value))}
              disabled={isPlaying}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-50"
            />
          </div>

          {/* Speed Slider */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Gauge className="w-3 h-3 text-cyan-400" />
                Kecepatan
              </span>
              <span className="font-mono text-amber-300 font-semibold">{getSpeedLabel(speedMs)}</span>
            </div>
            {/* Speed slider is inverted: slider min=10 (fast) to 1000 (slow), but we map slider value 1 to 5 */}
            <input
              type="range"
              min={15}
              max={800}
              step={15}
              // reverse so moving right means faster
              value={815 - speedMs}
              onChange={(e) => onChangeSpeed(815 - Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
