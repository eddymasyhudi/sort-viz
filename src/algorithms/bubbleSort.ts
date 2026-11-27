import { Step } from '../types/sorting';

export function generateBubbleSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...initialArray];
  const n = a.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  // Step 0: Inisialisasi
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [],
    codeLine: 1,
    explanation: 'Mulai Bubble Sort. Array belum terurut. Kita akan membandingkan elemen yang bersebelahan.',
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'idle',
  });

  for (let i = 0; i < n - 1; i++) {
    let swappedInThisPass = false;

    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [...sorted],
      codeLine: 2,
      explanation: `Iterasi ${i + 1} dari ${n - 1}: Menggelembungkan elemen terbesar yang tersisa ke posisi ${n - 1 - i}.`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'idle',
    });

    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;

      // Step: Comparing j and j+1
      steps.push({
        array: [...a],
        comparingIndices: [j, j + 1],
        swappingIndices: [],
        sortedIndices: [...sorted],
        codeLine: 4,
        explanation: `Bandingkan a[${j}] (${a[j]}) dengan a[${j + 1}] (${a[j + 1]}).`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'compare',
      });

      if (a[j] > a[j + 1]) {
        // Step: Swap decision
        const temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
        swaps++;
        swappedInThisPass = true;

        steps.push({
          array: [...a],
          comparingIndices: [],
          swappingIndices: [j, j + 1],
          sortedIndices: [...sorted],
          codeLine: 5,
          explanation: `Karena ${temp} > ${a[j]}, tukar (swap) posisi a[${j}] dan a[${j + 1}].`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'swap',
        });
      } else {
        steps.push({
          array: [...a],
          comparingIndices: [j, j + 1],
          swappingIndices: [],
          sortedIndices: [...sorted],
          codeLine: 4,
          explanation: `Karena ${a[j]} ≤ ${a[j + 1]}, urutan sudah benar. Tidak ada pertukaran.`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'compare',
        });
      }
    }

    // Element at n - 1 - i is now in its final sorted place
    sorted.push(n - 1 - i);
    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [...sorted],
      codeLine: 2,
      explanation: `Elemen ${a[n - 1 - i]} pada indeks ${n - 1 - i} sudah berada di posisi akhir yang benar (sorted).`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'sorted',
    });

    // Optimization: if no two elements were swapped by inner loop, array is sorted
    if (!swappedInThisPass) {
      for (let k = 0; k < n; k++) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [],
        sortedIndices: [...sorted],
        codeLine: 6,
        explanation: 'Tidak ada pertukaran pada iterasi ini. Array sudah terurut sempurna lebih awal (Early termination)!',
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'sorted',
      });
      break;
    }
  }

  // Ensure all marked sorted at end
  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: allSorted,
    codeLine: 7,
    explanation: `Proses selesai! Seluruh ${n} elemen telah berhasil terurut secara ascending. Total: ${comparisons} perbandingan, ${swaps} pertukaran.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'sorted',
  });

  return steps;
}
