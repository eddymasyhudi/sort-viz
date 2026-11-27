import { Step } from '../types/sorting';

export function generateQuickSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...initialArray];
  const n = a.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set<number>();

  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [],
    codeLine: 1,
    explanation: 'Mulai Quick Sort (Metode Divide and Conquer). Kita memilih elemen pivot dan mempartisi array di sekitarnya.',
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'idle',
  });

  function partition(low: number, high: number): number {
    const pivot = a[high];
    let i = low - 1;

    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: Array.from(sorted),
      specialIndices: { [high]: `PIVOT (${pivot})` },
      codeLine: 2,
      explanation: `Partisi sub-array [${low}..${high}]: Pilih elemen terakhir a[${high}] = ${pivot} sebagai Pivot.`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'mark',
    });

    for (let j = low; j < high; j++) {
      comparisons++;

      steps.push({
        array: [...a],
        comparingIndices: [j, high],
        swappingIndices: [],
        sortedIndices: Array.from(sorted),
        specialIndices: { [high]: `PIVOT (${pivot})`, [j]: `CEK (${a[j]})` },
        codeLine: 4,
        explanation: `Bandingkan a[${j}] (${a[j]}) dengan Pivot (${pivot}).`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'compare',
      });

      if (a[j] < pivot) {
        i++;
        if (i !== j) {
          const temp = a[i];
          a[i] = a[j];
          a[j] = temp;
          swaps++;

          steps.push({
            array: [...a],
            comparingIndices: [],
            swappingIndices: [i, j],
            sortedIndices: Array.from(sorted),
            specialIndices: { [high]: `PIVOT (${pivot})` },
            codeLine: 5,
            explanation: `Karena ${a[i]} < ${pivot}, tukar a[${i}] dengan a[${j}] untuk mengelompokkan ke bagian kiri pivot.`,
            comparisonsCount: comparisons,
            swapsCount: swaps,
            actionType: 'swap',
          });
        }
      }
    }

    // Tempatkan pivot di posisi i + 1
    const pivotPos = i + 1;
    if (pivotPos !== high) {
      const temp = a[pivotPos];
      a[pivotPos] = a[high];
      a[high] = temp;
      swaps++;

      steps.push({
        array: [...a],
        comparingIndices: [],
        swappingIndices: [pivotPos, high],
        sortedIndices: Array.from(sorted),
        specialIndices: { [pivotPos]: `PIVOT FINAL (${a[pivotPos]})` },
        codeLine: 6,
        explanation: `Tempatkan pivot ${a[pivotPos]} pada posisi partisi akhirnya yang benar di indeks ${pivotPos}.`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'swap',
      });
    }

    sorted.add(pivotPos);
    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: Array.from(sorted),
      specialIndices: { [pivotPos]: `TERURUT` },
      codeLine: 6,
      explanation: `Pivot di indeks ${pivotPos} (${a[pivotPos]}) sekarang pasti berada di posisi final terurut!`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'sorted',
    });

    return pivotPos;
  }

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high) {
      sorted.add(low);
    }
  }

  quickSort(0, n - 1);

  // Selesai
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    codeLine: 7,
    explanation: `Quick Sort selesai! Seluruh ${n} elemen telah terurut dengan cepat. Total: ${comparisons} perbandingan, ${swaps} pertukaran.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'sorted',
  });

  return steps;
}
