/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AlgorithmKey, ArrayPreset, Step } from './types/sorting';
import { getStepsForAlgorithm, ALGORITHMS } from './data/algorithmsData';
import { TopNav } from './components/TopNav';
import { VisualizerCanvas } from './components/VisualizerCanvas';
import { PlaybackControls } from './components/PlaybackControls';
import { PseudocodePanel } from './components/PseudocodePanel';
import { EducationalDeck } from './components/EducationalDeck';
import { CustomArrayModal } from './components/CustomArrayModal';
import { GuideModal } from './components/GuideModal';

// Array Generator Helper Functions
function generateArrayByPreset(size: number, preset: ArrayPreset): number[] {
  switch (preset) {
    case 'random': {
      return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 15);
    }
    case 'nearly_sorted': {
      const arr = Array.from({ length: size }, (_, i) => Math.floor(15 + (i * 80) / size));
      // Perturb ~2 to 3 pairs
      const swaps = Math.max(1, Math.floor(size / 6));
      for (let s = 0; s < swaps; s++) {
        const i1 = Math.floor(Math.random() * size);
        const i2 = Math.min(size - 1, i1 + 1);
        const temp = arr[i1];
        arr[i1] = arr[i2];
        arr[i2] = temp;
      }
      return arr;
    }
    case 'reversed': {
      return Array.from({ length: size }, (_, i) => Math.floor(95 - (i * 80) / size));
    }
    case 'few_unique': {
      const options = [20, 40, 60, 80];
      return Array.from({ length: size }, () => options[Math.floor(Math.random() * options.length)]);
    }
    default:
      return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 15);
  }
}

export default function App() {
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>('bubble');
  const [arraySize, setArraySize] = useState<number>(16);
  const [preset, setPreset] = useState<ArrayPreset>('random');
  const [speedMs, setSpeedMs] = useState<number>(200);

  // Raw array source
  const [baseArray, setBaseArray] = useState<number[]>(() =>
    generateArrayByPreset(16, 'random')
  );

  // Precomputed deterministic steps
  const steps: Step[] = useMemo(() => {
    return getStepsForAlgorithm(algorithm, baseArray);
  }, [algorithm, baseArray]);

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Modals state
  const [isCustomModalOpen, setIsCustomModalOpen] = useState<boolean>(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);

  // Safely clamp step index when steps change
  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [algorithm, baseArray]);

  const currentStep: Step = steps[currentStepIndex] || steps[0] || {
    array: baseArray,
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [],
    codeLine: 1,
    explanation: 'Memulai visualisasi.',
    comparisonsCount: 0,
    swapsCount: 0,
    actionType: 'idle',
  };

  const maxVal = useMemo(() => {
    return Math.max(...baseArray, 100);
  }, [baseArray]);

  // Playback timer loop
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speedMs, steps.length]);

  // Handlers
  const handleTogglePlay = useCallback(() => {
    if (currentStepIndex >= steps.length - 1) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  }, [currentStepIndex, steps.length]);

  const handleStepForward = useCallback(() => {
    if (isPlaying) setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  }, [isPlaying, steps.length]);

  const handleStepBackward = useCallback(() => {
    if (isPlaying) setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  }, [isPlaying]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  }, []);

  const handleJumpToEnd = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex(steps.length - 1);
  }, [steps.length]);

  const handleSeek = useCallback(
    (index: number) => {
      setIsPlaying(false);
      setCurrentStepIndex(Math.max(0, Math.min(steps.length - 1, index)));
    },
    [steps.length]
  );

  const handleChangeArraySize = useCallback(
    (newSize: number) => {
      setArraySize(newSize);
      setIsPlaying(false);
      const newArr = generateArrayByPreset(newSize, preset);
      setBaseArray(newArr);
    },
    [preset]
  );

  const handleGeneratePreset = useCallback(
    (newPreset: ArrayPreset) => {
      setPreset(newPreset);
      setIsPlaying(false);
      const newArr = generateArrayByPreset(arraySize, newPreset);
      setBaseArray(newArr);
    },
    [arraySize]
  );

  const handleCustomArraySubmit = useCallback((customArr: number[]) => {
    setArraySize(customArr.length);
    setBaseArray(customArr);
    setIsPlaying(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500/20 selection:text-cyan-200">
      {/* 3-Zone Clean Header */}
      <TopNav
        currentAlgorithm={algorithm}
        onSelectAlgorithm={(algoKey) => {
          setIsPlaying(false);
          setAlgorithm(algoKey);
        }}
        onOpenGuide={() => setIsGuideModalOpen(true)}
        onOpenCustomArray={() => setIsCustomModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        {/* Layout Grid: Visualizer Stage + Controls on Left/Center, Code + Edu on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Visualizer Stage & Transport Controls (8 Cols on Desktop) */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Visualizer Canvas with Proportional Bars */}
            <VisualizerCanvas currentStep={currentStep} maxVal={maxVal} />

            {/* Playback & Parameter Controls */}
            <PlaybackControls
              isPlaying={isPlaying}
              currentStepIndex={currentStepIndex}
              totalSteps={steps.length}
              arraySize={arraySize}
              speedMs={speedMs}
              currentPreset={preset}
              onTogglePlay={handleTogglePlay}
              onStepForward={handleStepForward}
              onStepBackward={handleStepBackward}
              onReset={handleReset}
              onJumpToEnd={handleJumpToEnd}
              onSeek={handleSeek}
              onChangeArraySize={handleChangeArraySize}
              onChangeSpeed={setSpeedMs}
              onGeneratePreset={handleGeneratePreset}
            />
          </div>

          {/* Educational Sidebar: Pseudocode & Theory Matrix (4 Cols on Desktop) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* Pseudocode Highlighter synchronized with animation */}
            <PseudocodePanel
              algorithmKey={algorithm}
              activeLine={currentStep.codeLine}
            />

            {/* Educational Deck with Active Step Explanation and Metrics */}
            <EducationalDeck
              currentStep={currentStep}
              algorithmKey={algorithm}
              stepIndex={currentStepIndex}
              totalSteps={steps.length}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      <CustomArrayModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onSubmit={handleCustomArraySubmit}
        currentArray={baseArray}
      />

      <GuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      {/* Minimalist Educational Footer */}
      <footer className="w-full border-t border-slate-900 bg-slate-950 py-4 px-6 text-center text-xs text-slate-500">
        <p>
          SortViz Studio · Visualisasi Algoritma Edukatif untuk Pembelajaran Ilmu Komputer
        </p>
      </footer>
    </div>
  );
}
