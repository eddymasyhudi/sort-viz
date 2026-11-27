export type AlgorithmKey = 'bubble' | 'selection' | 'insertion' | 'quick' | 'merge';

export type ElementStatus = 'default' | 'comparing' | 'swapping' | 'sorted' | 'special';

export interface Step {
  array: number[];
  comparingIndices: number[];
  swappingIndices: number[];
  sortedIndices: number[];
  specialIndices?: { [index: number]: string }; // e.g. { [minIdx]: 'MIN', [pivot]: 'PIVOT', [key]: 'KEY' }
  codeLine: number; // 1-based index matching pseudocode
  explanation: string;
  comparisonsCount: number;
  swapsCount: number;
  actionType: 'compare' | 'swap' | 'overwrite' | 'sorted' | 'mark' | 'idle';
}

export interface ComplexityInfo {
  timeBest: string;
  timeAvg: string;
  timeWorst: string;
  space: string;
  stable: boolean;
  method: string; // e.g. "Exchanging", "Selection", "Insertion", "Partitioning"
}

export interface AlgorithmMeta {
  key: AlgorithmKey;
  name: string;
  tagline: string;
  description: string;
  howItWorks: string[];
  complexity: ComplexityInfo;
  pseudocode: {
    title: string;
    lines: { num: number; text: string; indent: number }[];
  };
}

export type ArrayPreset = 'random' | 'nearly_sorted' | 'reversed' | 'few_unique';
