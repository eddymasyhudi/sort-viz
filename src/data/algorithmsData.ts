import { AlgorithmKey, AlgorithmMeta } from '../types/sorting';
import { generateBubbleSortSteps } from '../algorithms/bubbleSort';
import { generateSelectionSortSteps } from '../algorithms/selectionSort';
import { generateInsertionSortSteps } from '../algorithms/insertionSort';
import { generateQuickSortSteps } from '../algorithms/quickSort';
import { generateMergeSortSteps } from '../algorithms/mergeSort';

export const ALGORITHMS: Record<AlgorithmKey, AlgorithmMeta> = {
  bubble: {
    key: 'bubble',
    name: 'Bubble Sort',
    tagline: 'Algoritma penukaran berulang elemen bersebelahan',
    description:
      'Bubble Sort bekerja dengan cara membandingkan pasangan elemen yang bersebelahan secara berulang, dan menukarnya jika berada dalam urutan yang salah. Elemen terbesar akan perlahan "menggelembung" naik ke posisi paling akhir pada setiap putaran iterasi.',
    howItWorks: [
      'Bandingkan elemen a[j] dengan elemen a[j+1] di sebelahnya.',
      'Jika a[j] > a[j+1], tukar posisi kedua nilai tersebut.',
      'Ulangi proses ini untuk semua pasangan hingga akhir array yang belum terurut.',
      'Di akhir setiap putaran luar, elemen terbesar pasti berada di posisi finalnya.',
      'Optimasi: Jika dalam satu putaran tidak ada pertukaran sama sekali, array sudah terurut.',
    ],
    complexity: {
      timeBest: 'O(n)',
      timeAvg: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      stable: true,
      method: 'Penukaran (Exchanging)',
    },
    pseudocode: {
      title: 'Pseudocode Bubble Sort',
      lines: [
        { num: 1, text: 'procedure bubbleSort(A : list of sortable items)', indent: 0 },
        { num: 2, text: 'for i = 0 to n - 2 do', indent: 1 },
        { num: 3, text: 'swapped = false', indent: 2 },
        { num: 4, text: 'for j = 0 to n - 2 - i do', indent: 2 },
        { num: 5, text: 'if A[j] > A[j + 1] then', indent: 3 },
        { num: 6, text: 'swap(A[j], A[j + 1]); swapped = true', indent: 4 },
        { num: 7, text: 'if not swapped then break  // early stop', indent: 2 },
      ],
    },
  },
  selection: {
    key: 'selection',
    name: 'Selection Sort',
    tagline: 'Mencari nilai minimum dan menaruhnya di posisi awal',
    description:
      'Selection Sort membagi array menjadi dua bagian: bagian kiri yang sudah terurut dan bagian kanan yang belum terurut. Pada setiap langkah, algoritma mencari elemen terkecil di bagian yang belum terurut, lalu menukarnya dengan elemen pertama dari bagian tersebut.',
    howItWorks: [
      'Tetapkan indeks awal bagian belum terurut sebagai minimum sementara.',
      'Pindai seluruh sisa array untuk menemukan nilai yang lebih kecil.',
      'Jika ditemukan nilai yang lebih kecil, perbarui penunjuk minimum.',
      'Setelah pemindaian selesai, tukar nilai minimum tersebut ke posisi awal.',
      'Perluas rentang bagian yang sudah terurut dan ulangi hingga tuntas.',
    ],
    complexity: {
      timeBest: 'O(n²)',
      timeAvg: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      stable: false,
      method: 'Pemilihan (Selection)',
    },
    pseudocode: {
      title: 'Pseudocode Selection Sort',
      lines: [
        { num: 1, text: 'procedure selectionSort(A : list of sortable items)', indent: 0 },
        { num: 2, text: 'for i = 0 to n - 2 do', indent: 1 },
        { num: 3, text: 'min_idx = i', indent: 2 },
        { num: 4, text: 'for j = i + 1 to n - 1 do', indent: 2 },
        { num: 5, text: 'if A[j] < A[min_idx] then min_idx = j', indent: 3 },
        { num: 6, text: 'if min_idx != i then swap(A[i], A[min_idx])', indent: 2 },
        { num: 7, text: 'end procedure', indent: 0 },
      ],
    },
  },
  insertion: {
    key: 'insertion',
    name: 'Insertion Sort',
    tagline: 'Menyisipkan setiap elemen ke posisi yang tepat seperti kartu',
    description:
      'Insertion Sort bekerja mirip seperti cara seseorang menyusun kartu remi di tangan. Elemen diambil satu per satu dari bagian yang belum terurut, lalu disisipkan ke posisi yang tepat di antara elemen-elemen yang sudah terurut di sebelah kirinya.',
    howItWorks: [
      'Asumsikan elemen pertama pada indeks 0 sudah terurut.',
      'Ambil elemen berikutnya sebagai "kunci" (key).',
      'Bandingkan kunci dengan elemen-elemen di sebelah kirinya yang sudah terurut.',
      'Geser semua elemen yang lebih besar dari kunci satu posisi ke kanan.',
      'Sisipkan nilai kunci ke ruang kosong yang terbentuk.',
    ],
    complexity: {
      timeBest: 'O(n)',
      timeAvg: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      stable: true,
      method: 'Penyisipan (Insertion)',
    },
    pseudocode: {
      title: 'Pseudocode Insertion Sort',
      lines: [
        { num: 1, text: 'procedure insertionSort(A : list of sortable items)', indent: 0 },
        { num: 2, text: 'for i = 1 to n - 1 do', indent: 1 },
        { num: 3, text: 'key = A[i]; j = i - 1', indent: 2 },
        { num: 4, text: 'while j >= 0 and A[j] > key do', indent: 2 },
        { num: 5, text: 'A[j + 1] = A[j]; j = j - 1', indent: 3 },
        { num: 6, text: 'A[j + 1] = key', indent: 2 },
        { num: 7, text: 'end procedure', indent: 0 },
      ],
    },
  },
  quick: {
    key: 'quick',
    name: 'Quick Sort',
    tagline: 'Divide & Conquer dengan partisi poros (pivot)',
    description:
      'Quick Sort adalah algoritma sangat cepat yang menggunakan strategi Divide and Conquer. Algoritma memilih sebuah elemen sebagai poros (pivot), lalu mempartisi array sedemikian rupa sehingga elemen lebih kecil berada di kiri pivot dan elemen lebih besar di kanan pivot.',
    howItWorks: [
      'Pilih satu elemen sebagai poros (pivot), misalnya elemen paling kanan.',
      'Pindai array dan tempatkan elemen yang lebih kecil dari pivot ke sisi kiri.',
      'Pindahkan pivot ke posisi pemisah yang benar di antara kedua grup.',
      'Terapkan Quick Sort secara rekursif pada sub-array kiri dan kanan pivot.',
    ],
    complexity: {
      timeBest: 'O(n log n)',
      timeAvg: 'O(n log n)',
      timeWorst: 'O(n²)',
      space: 'O(log n)',
      stable: false,
      method: 'Partisi (Partitioning)',
    },
    pseudocode: {
      title: 'Pseudocode Quick Sort (Lomuto Partition)',
      lines: [
        { num: 1, text: 'procedure quickSort(A, low, high)', indent: 0 },
        { num: 2, text: 'if low < high then', indent: 1 },
        { num: 3, text: 'pivot = A[high]; i = low - 1', indent: 2 },
        { num: 4, text: 'for j = low to high - 1 do', indent: 2 },
        { num: 5, text: 'if A[j] < pivot then i++; swap(A[i], A[j])', indent: 3 },
        { num: 6, text: 'swap(A[i + 1], A[high]); pi = i + 1', indent: 2 },
        { num: 7, text: 'quickSort(A, low, pi - 1); quickSort(A, pi + 1, high)', indent: 2 },
      ],
    },
  },
  merge: {
    key: 'merge',
    name: 'Merge Sort',
    tagline: 'Divide & Conquer stabil dengan penggabungan terurut',
    description:
      'Merge Sort membagi array menjadi dua bagian secara berulang hingga tiap bagian hanya memiliki 1 elemen. Kemudian, bagian-bagian tersebut digabungkan kembali secara berpasangan dalam urutan yang tepat dengan performa waktu yang stabil terjamin O(n log n).',
    howItWorks: [
      'Bagi array menjadi dua bagian di titik tengah (mid).',
      'Urutkan separuh kiri dan separuh kanan secara rekursif.',
      'Gabungkan (merge) dua sub-array terurut menjadi satu array terurut.',
      'Bandingkan elemen terdepan dari kedua sub-array untuk menyusun urutan.',
    ],
    complexity: {
      timeBest: 'O(n log n)',
      timeAvg: 'O(n log n)',
      timeWorst: 'O(n log n)',
      space: 'O(n)',
      stable: true,
      method: 'Penggabungan (Merging)',
    },
    pseudocode: {
      title: 'Pseudocode Merge Sort',
      lines: [
        { num: 1, text: 'procedure mergeSort(A, left, right)', indent: 0 },
        { num: 2, text: 'if left < right then', indent: 1 },
        { num: 3, text: 'mid = floor((left + right) / 2)', indent: 2 },
        { num: 4, text: 'mergeSort(A, left, mid); mergeSort(A, mid + 1, right)', indent: 2 },
        { num: 5, text: 'while i < len(L) and j < len(R) do', indent: 2 },
        { num: 6, text: 'if L[i] <= R[j] then A[k] = L[i] else A[k] = R[j]', indent: 3 },
        { num: 7, text: 'copyRemaining(L, R, A)', indent: 2 },
        { num: 8, text: 'end procedure', indent: 0 },
      ],
    },
  },
};

export function getStepsForAlgorithm(algorithm: AlgorithmKey, array: number[]) {
  switch (algorithm) {
    case 'bubble':
      return generateBubbleSortSteps(array);
    case 'selection':
      return generateSelectionSortSteps(array);
    case 'insertion':
      return generateInsertionSortSteps(array);
    case 'quick':
      return generateQuickSortSteps(array);
    case 'merge':
      return generateMergeSortSteps(array);
    default:
      return generateBubbleSortSteps(array);
  }
}
