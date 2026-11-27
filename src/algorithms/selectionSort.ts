import { Step } from '../types/sorting';

export function generateSelectionSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...initialArray];
  const n = a.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [],
    codeLine: 1,
    explanation: 'Mulai Selection Sort. Algoritma akan mencari nilai minimum dari bagian yang belum terurut dan menempatkannya di awal.',
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'idle',
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [...sorted],
      specialIndices: { [minIdx]: 'MIN' },
      codeLine: 2,
      explanation: `Iterasi ${i + 1}: Asumsikan nilai terkecil sementara berada di indeks ${i} (${a[i]}).`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'mark',
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;

      steps.push({
        array: [...a],
        comparingIndices: [j, minIdx],
        swappingIndices: [],
        sortedIndices: [...sorted],
        specialIndices: { [minIdx]: 'MIN' },
        codeLine: 4,
        explanation: `Bandingkan kandidat a[${j}] (${a[j]}) dengan nilai minimum sementara a[${minIdx}] (${a[minIdx]}).`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'compare',
      });

      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({
          array: [...a],
          comparingIndices: [j],
          swappingIndices: [],
          sortedIndices: [...sorted],
          specialIndices: { [minIdx]: 'MIN BARU' },
          codeLine: 5,
          explanation: `Ditemukan nilai lebih kecil! Minimum baru sekarang adalah ${a[minIdx]} pada indeks ${minIdx}.`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'mark',
        });
      }
    }

    if (minIdx !== i) {
      const temp = a[i];
      a[i] = a[minIdx];
      a[minIdx] = temp;
      swaps++;

      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [i, minIdx],
        sortedIndices: [...sorted],
        specialIndices: { [i]: 'TERKECIL' },
        codeLine: 6,
        explanation: `Tukar nilai minimum ${a[i]} (dari indeks ${minIdx}) ke posisi target indeks ${i}.`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'swap',
      });
    } else {
      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [],
        sortedIndices: [...sorted],
        specialIndices: { [i]: 'SUDAH TEPAT' },
        codeLine: 6,
        explanation: `Elemen ${a[i]} di indeks ${i} sudah merupakan nilai terkecil, tidak perlu ditukar.`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'idle',
      });
    }

    sorted.push(i);
    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [...sorted],
      codeLine: 2,
      explanation: `Posisi ${i} kini sudah terurut pasti dengan nilai ${a[i]}.`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'sorted',
    });
  }

  // The last remaining element is automatically sorted
  sorted.push(n - 1);
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    codeLine: 7,
    explanation: `Selection Sort selesai! Seluruh ${n} elemen telah berada pada posisi terurut yang tepat. Total: ${comparisons} perbandingan, ${swaps} pertukaran.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'sorted',
  });

  return steps;
}
