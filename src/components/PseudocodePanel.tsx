import React, { useState } from 'react';
import { AlgorithmKey } from '../types/sorting';
import { ALGORITHMS } from '../data/algorithmsData';
import { Code, Terminal } from 'lucide-react';

interface PseudocodePanelProps {
  algorithmKey: AlgorithmKey;
  activeLine: number;
}

type LanguageOption = 'pseudocode' | 'javascript' | 'python';

export const PseudocodePanel: React.FC<PseudocodePanelProps> = ({
  algorithmKey,
  activeLine,
}) => {
  const [lang, setLang] = useState<LanguageOption>('pseudocode');
  const algoMeta = ALGORITHMS[algorithmKey];

  // Language specific implementations for education
  const getCodeLines = () => {
    if (lang === 'javascript') {
      switch (algorithmKey) {
        case 'bubble':
          return [
            { num: 1, text: 'function bubbleSort(arr) {', indent: 0 },
            { num: 2, text: '  for (let i = 0; i < arr.length - 1; i++) {', indent: 1 },
            { num: 3, text: '    let swapped = false;', indent: 2 },
            { num: 4, text: '    for (let j = 0; j < arr.length - 1 - i; j++) {', indent: 2 },
            { num: 5, text: '      if (arr[j] > arr[j + 1]) {', indent: 3 },
            { num: 6, text: '        [arr[j], arr[j+1]] = [arr[j+1], arr[j]]; swapped = true;', indent: 4 },
            { num: 7, text: '    if (!swapped) break;', indent: 2 },
          ];
        case 'selection':
          return [
            { num: 1, text: 'function selectionSort(arr) {', indent: 0 },
            { num: 2, text: '  for (let i = 0; i < arr.length - 1; i++) {', indent: 1 },
            { num: 3, text: '    let minIdx = i;', indent: 2 },
            { num: 4, text: '    for (let j = i + 1; j < arr.length; j++) {', indent: 2 },
            { num: 5, text: '      if (arr[j] < arr[minIdx]) minIdx = j;', indent: 3 },
            { num: 6, text: '    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];', indent: 2 },
            { num: 7, text: '  return arr;', indent: 1 },
          ];
        case 'insertion':
          return [
            { num: 1, text: 'function insertionSort(arr) {', indent: 0 },
            { num: 2, text: '  for (let i = 1; i < arr.length; i++) {', indent: 1 },
            { num: 3, text: '    let key = arr[i], j = i - 1;', indent: 2 },
            { num: 4, text: '    while (j >= 0 && arr[j] > key) {', indent: 2 },
            { num: 5, text: '      arr[j + 1] = arr[j]; j--;', indent: 3 },
            { num: 6, text: '    arr[j + 1] = key;', indent: 2 },
            { num: 7, text: '  return arr;', indent: 1 },
          ];
        case 'quick':
          return [
            { num: 1, text: 'function quickSort(arr, low, high) {', indent: 0 },
            { num: 2, text: '  if (low < high) {', indent: 1 },
            { num: 3, text: '    const pivot = arr[high]; let i = low - 1;', indent: 2 },
            { num: 4, text: '    for (let j = low; j < high; j++) {', indent: 2 },
            { num: 5, text: '      if (arr[j] < pivot) { i++; swap(arr, i, j); }', indent: 3 },
            { num: 6, text: '    swap(arr, i + 1, high); const pi = i + 1;', indent: 2 },
            { num: 7, text: '    quickSort(arr, low, pi - 1); quickSort(arr, pi + 1, high);', indent: 2 },
          ];
        case 'merge':
          return [
            { num: 1, text: 'function mergeSort(arr, left, right) {', indent: 0 },
            { num: 2, text: '  if (left < right) {', indent: 1 },
            { num: 3, text: '    const mid = Math.floor((left + right) / 2);', indent: 2 },
            { num: 4, text: '    mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right);', indent: 2 },
            { num: 5, text: '    while (i < L.length && j < R.length) {', indent: 2 },
            { num: 6, text: '      arr[k] = (L[i] <= R[j]) ? L[i++] : R[j++]; k++;', indent: 3 },
            { num: 7, text: '    copyRemaining(L, R, arr);', indent: 2 },
          ];
      }
    } else if (lang === 'python') {
      switch (algorithmKey) {
        case 'bubble':
          return [
            { num: 1, text: 'def bubble_sort(arr):', indent: 0 },
            { num: 2, text: '    for i in range(len(arr) - 1):', indent: 1 },
            { num: 3, text: '        swapped = False', indent: 2 },
            { num: 4, text: '        for j in range(len(arr) - 1 - i):', indent: 2 },
            { num: 5, text: '            if arr[j] > arr[j + 1]:', indent: 3 },
            { num: 6, text: '                arr[j], arr[j+1] = arr[j+1], arr[j]; swapped = True', indent: 4 },
            { num: 7, text: '        if not swapped: break', indent: 2 },
          ];
        case 'selection':
          return [
            { num: 1, text: 'def selection_sort(arr):', indent: 0 },
            { num: 2, text: '    for i in range(len(arr) - 1):', indent: 1 },
            { num: 3, text: '        min_idx = i', indent: 2 },
            { num: 4, text: '        for j in range(i + 1, len(arr)):', indent: 2 },
            { num: 5, text: '            if arr[j] < arr[min_idx]: min_idx = j', indent: 3 },
            { num: 6, text: '        arr[i], arr[min_idx] = arr[min_idx], arr[i]', indent: 2 },
            { num: 7, text: '    return arr', indent: 1 },
          ];
        case 'insertion':
          return [
            { num: 1, text: 'def insertion_sort(arr):', indent: 0 },
            { num: 2, text: '    for i in range(1, len(arr)):', indent: 1 },
            { num: 3, text: '        key = arr[i]; j = i - 1', indent: 2 },
            { num: 4, text: '        while j >= 0 and arr[j] > key:', indent: 2 },
            { num: 5, text: '            arr[j + 1] = arr[j]; j -= 1', indent: 3 },
            { num: 6, text: '        arr[j + 1] = key', indent: 2 },
            { num: 7, text: '    return arr', indent: 1 },
          ];
        case 'quick':
          return [
            { num: 1, text: 'def quick_sort(arr, low, high):', indent: 0 },
            { num: 2, text: '    if low < high:', indent: 1 },
            { num: 3, text: '        pivot = arr[high]; i = low - 1', indent: 2 },
            { num: 4, text: '        for j in range(low, high):', indent: 2 },
            { num: 5, text: '            if arr[j] < pivot: i += 1; arr[i], arr[j] = arr[j], arr[i]', indent: 3 },
            { num: 6, text: '        arr[i + 1], arr[high] = arr[high], arr[i + 1]; pi = i + 1', indent: 2 },
            { num: 7, text: '        quick_sort(arr, low, pi - 1); quick_sort(arr, pi + 1, high)', indent: 2 },
          ];
        case 'merge':
          return [
            { num: 1, text: 'def merge_sort(arr, left, right):', indent: 0 },
            { num: 2, text: '    if left < right:', indent: 1 },
            { num: 3, text: '        mid = (left + right) // 2', indent: 2 },
            { num: 4, text: '        merge_sort(arr, left, mid); merge_sort(arr, mid + 1, right)', indent: 2 },
            { num: 5, text: '        while i < len(L) and j < len(R):', indent: 2 },
            { num: 6, text: '            arr[k] = L[i] if L[i] <= R[j] else R[j]; k += 1', indent: 3 },
            { num: 7, text: '        # copy remaining elements', indent: 2 },
          ];
      }
    }
    return algoMeta.pseudocode.lines;
  };

  const lines = getCodeLines();

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 flex flex-col gap-3 shadow-xl">
      {/* Header with Title and Language Tabs */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white tracking-wide">
            Eksekusi Kode Real-Time
          </h3>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setLang('pseudocode')}
            className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
              lang === 'pseudocode' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Pseudocode
          </button>
          <button
            type="button"
            onClick={() => setLang('javascript')}
            className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
              lang === 'javascript' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            JavaScript
          </button>
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
              lang === 'python' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Python
          </button>
        </div>
      </div>

      {/* Code Listing Area */}
      <div className="w-full bg-slate-950 rounded-xl p-3 font-mono text-xs overflow-x-auto border border-slate-800/80 leading-relaxed">
        {lines.map((line) => {
          const isCurrent = line.num === activeLine;
          return (
            <div
              key={line.num}
              className={`flex items-center gap-3 px-2 py-1 rounded transition-colors ${
                isCurrent
                  ? 'bg-cyan-500/20 text-cyan-200 border-l-4 border-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:bg-slate-900/60'
              }`}
            >
              {/* Line indicator or number */}
              <div className="w-6 shrink-0 text-right select-none text-[11px] font-mono text-slate-600">
                {isCurrent ? (
                  <span className="text-cyan-400 font-bold">▶</span>
                ) : (
                  line.num
                )}
              </div>

              {/* Code text with indentation */}
              <div
                className="whitespace-pre flex-1"
                style={{ paddingLeft: `${line.indent * 12}px` }}
              >
                {line.text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
