import { Step } from '../types/sorting';

export function generateInsertionSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...initialArray];
  const n = a.length;
  let comparisons = 0;
  let swaps = 0; // In insertion sort, counts shifts/insertions

  // Inisialisasi: elemen pertama dianggap sudah terurut
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: [0],
    codeLine: 1,
    explanation: `Mulai Insertion Sort. Sub-array dengan 1 elemen pertama (indeks 0: ${a[0]}) dianggap sudah terurut secara parsial.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'idle',
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    // Ambil kunci
    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: Array.from({ length: i }, (_, idx) => idx),
      specialIndices: { [i]: `KUNCI (${key})` },
      codeLine: 2,
      explanation: `Pilih elemen kunci a[${i}] = ${key}. Cari posisi yang tepat di antara elemen-elemen yang sudah terurut di sebelah kiri.`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'mark',
    });

    while (j >= 0) {
      comparisons++;

      steps.push({
        array: [...a],
        comparingIndices: [j, j + 1],
        swappingIndices: [],
        sortedIndices: Array.from({ length: i }, (_, idx) => (idx <= j ? idx : -1)).filter((x) => x !== -1),
        specialIndices: { [j + 1]: `POS KUNCI`, [j]: `PEMBANDING` },
        codeLine: 4,
        explanation: `Bandingkan elemen terurut a[${j}] (${a[j]}) dengan nilai kunci (${key}).`,
        comparisonsCount: comparisons,
        swapsCount: swaps,
        actionType: 'compare',
      });

      if (a[j] > key) {
        // Geser ke kanan
        a[j + 1] = a[j];
        swaps++;

        steps.push({
          array: [...a],
          comparingIndices: [],
          swappingIndices: [j, j + 1],
          sortedIndices: Array.from({ length: i }, (_, idx) => (idx < j ? idx : -1)).filter((x) => x !== -1),
          specialIndices: { [j + 1]: `GESER (${a[j + 1]})` },
          codeLine: 5,
          explanation: `Karena ${a[j + 1]} > ${key}, geser ${a[j + 1]} satu posisi ke kanan (indeks ${j + 1}).`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'overwrite',
        });

        j--;
      } else {
        steps.push({
          array: [...a],
          comparingIndices: [j],
          swappingIndices: [],
          sortedIndices: Array.from({ length: i + 1 }, (_, idx) => idx),
          codeLine: 4,
          explanation: `Karena ${a[j]} ≤ ${key}, posisi yang tepat untuk kunci telah ditemukan di indeks ${j + 1}.`,
          comparisonsCount: comparisons,
          swapsCount: swaps,
          actionType: 'compare',
        });
        break;
      }
    }

    // Tempatkan key pada j + 1
    a[j + 1] = key;

    steps.push({
      array: [...a],
      comparingIndices: [],
      swappingIndices: [j + 1],
      sortedIndices: Array.from({ length: i + 1 }, (_, idx) => idx),
      specialIndices: { [j + 1]: `SISIPKAN (${key})` },
      codeLine: 6,
      explanation: `Sisipkan nilai kunci ${key} ke dalam indeks ${j + 1}. Sekarang sub-array hingga indeks ${i} telah terurut.`,
      comparisonsCount: comparisons,
      swapsCount: swaps,
      actionType: 'overwrite',
    });
  }

  // Selesai
  steps.push({
    array: [...a],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    codeLine: 7,
    explanation: `Insertion Sort selesai! Seluruh ${n} elemen berhasil disisipkan pada posisi yang benar. Total: ${comparisons} perbandingan, ${swaps} pergeseran.`,
    comparisonsCount: comparisons,
    swapsCount: swaps,
    actionType: 'sorted',
  });

  return steps;
}
