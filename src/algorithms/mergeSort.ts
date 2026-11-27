import { Step } from '../types/sorting';

export function generateMergeSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...initialArray];
  const n = a.length;
  let comparisons = 0;
  let swaps = 0; // counts array overwrites/copies
  const sorted = new Set<number>();

  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [],
    codeLine: 1,
    explanation: 'Mulai Merge Sort (Metode Divide & Conquer). Array akan dipecah menjadi dua bagian rekursif lalu digabungkan kembali secara terurut.',
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'idle',
  });

  function merge(left: number, mid: number, right: number) {
    const leftArr = a.slice(left, mid + 1);
    const rightArr = a.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: Array.from(sorted),
      specialIndices: { [left]: 'SUB-L', [right]: 'SUB-R' },
      codeLine: 4,
      explanation: `Menggabungkan (merge) dua sub-array terurut: [${left}..${mid}] dan [${mid + 1}..${right}].`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'mark',
    });

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      const currentLeftIdx = left + i;
      const currentRightIdx = mid + 1 + j;

      steps.push({
        array: [...a],
        comparingIndices: [currentLeftIdx, currentRightIdx],
        swappingIndices: [],
        sortedIndices: Array.from(sorted),
        codeLine: 5,
        explanation: `Bandingkan nilai sub-kiri (${leftArr[i]}) dengan sub-kanan (${rightArr[j]}).`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'compare',
      });

      if (leftArr[i] <= rightArr[j]) {
        a[k] = leftArr[i];
        swaps++;

        steps.push({
          array: [...a],
          comparingIndices: [],
          swappingIndices: [k],
          sortedIndices: Array.from(sorted),
          specialIndices: { [k]: `MERGE (${a[k]})` },
          codeLine: 6,
          explanation: `Pilih ${leftArr[i]} dari sub-kiri dan tempatkan ke posisi ${k}.`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'overwrite',
        });
        i++;
      } else {
        a[k] = rightArr[j];
        swaps++;

        steps.push({
          array: [...a],
          comparingIndices: [],
          swappingIndices: [k],
          sortedIndices: Array.from(sorted),
          specialIndices: { [k]: `MERGE (${a[k]})` },
          codeLine: 6,
          explanation: `Pilih ${rightArr[j]} dari sub-kanan dan tempatkan ke posisi ${k}.`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'overwrite',
        });
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      a[k] = leftArr[i];
      swaps++;
      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [k],
        sortedIndices: Array.from(sorted),
        specialIndices: { [k]: `SISA (${a[k]})` },
        codeLine: 7,
        explanation: `Salin sisa elemen sub-kiri ${leftArr[i]} ke posisi ${k}.`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'overwrite',
      });
      i++;
      k++;
    }

    while (j < rightArr.length) {
      a[k] = rightArr[j];
      swaps++;
      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [k],
        sortedIndices: Array.from(sorted),
        specialIndices: { [k]: `SISA (${a[k]})` },
        codeLine: 7,
        explanation: `Salin sisa elemen sub-kanan ${rightArr[j]} ke posisi ${k}.`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'overwrite',
      });
      j++;
      k++;
    }

    // Jika seluruh rentang digabung (di akhir rekursi utama)
    if (left === 0 && right === n - 1) {
      for (let idx = 0; idx < n; idx++) sorted.add(idx);
    }
  }

  function mergeSort(left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSort(left, mid);
      mergeSort(mid + 1, right);
      merge(left, mid, right);
    }
  }

  mergeSort(0, n - 1);

  // Selesai
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    codeLine: 8,
    explanation: `Merge Sort selesai! Seluruh ${n} elemen telah digabung secara berurutan stabil. Total: ${comparisons} perbandingan, ${swaps} penyalinan.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'sorted',
  });

  return steps;
}
