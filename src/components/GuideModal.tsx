import React from 'react';
import { X, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">
              Panduan Edukasi Algoritma Pengurutan (Sorting)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300">
          <section>
            <h3 className="font-bold text-white mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              1. Apa itu Algoritma Sorting?
            </h3>
            <p>
              Sorting (pengurutan) adalah proses menata sekumpulan elemen data ke dalam urutan tertentu (biasanya menaik/ascending dari kecil ke besar, atau menurun/descending). Algoritma sorting adalah fondasi penting dalam ilmu komputer untuk pencarian cepat (seperti Binary Search) dan optimasi pengolahan data.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              2. Perbandingan Tiga Algoritma Dasar
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">
              <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl">
                <span className="font-bold text-cyan-300 block mb-1">Bubble Sort</span>
                <p className="text-xs text-slate-400">
                  Membandingkan pasangan tetangga. Nilai terbesar naik ke atas seperti gelembung udara di dalam air. Sangat intuitif tetapi lambat untuk data besar.
                </p>
              </div>
              <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl">
                <span className="font-bold text-amber-300 block mb-1">Selection Sort</span>
                <p className="text-xs text-slate-400">
                  Mencari nilai minimum dari sisa array dan menukarnya ke posisi target awal. Jumlah pertukaran minimal (maksimal n-1 kali).
                </p>
              </div>
              <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl">
                <span className="font-bold text-emerald-300 block mb-1">Insertion Sort</span>
                <p className="text-xs text-slate-400">
                  Menyisipkan kartu satu demi satu ke posisi terurut. Sangat efisien untuk array yang sudah hampir terurut (kompleksitas linear O(n)).
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              3. Konsep Stabilitas (Stability)
            </h3>
            <p>
              Algoritma dikatakan <strong>stabil (stable)</strong> jika dua elemen dengan nilai kunci yang sama mempertahankan urutan relatif aslinya setelah diurutkan.
            </p>
            <ul className="mt-1 list-disc list-inside text-xs text-slate-400 space-y-1">
              <li><strong>Bubble Sort & Insertion Sort</strong>: Bersifat Stabil.</li>
              <li><strong>Selection Sort & Quick Sort</strong>: Tidak Stabil (pertukaran jarak jauh dapat mengubah urutan awal elemen kembar).</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              4. Cara Menggunakan Visualizer Ini
            </h3>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• Tekan tombol <strong>Mulai (Play)</strong> untuk memutar animasi otomatis.</li>
              <li>• Gunakan tombol <strong>Maju (Step Forward)</strong> dan <strong>Mundur (Step Backward)</strong> untuk mempelajari detail tiap perbandingan.</li>
              <li>• Geser slider <strong>Langkah</strong> untuk melompat langsung ke momen tertentu.</li>
              <li>• Perhatikan <strong>Penyorotan Kode Semu (Pseudocode)</strong> yang bergerak selaras dengan batang diagram.</li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow transition-colors cursor-pointer"
          >
            Mengerti, Lanjutkan Visualisasi
          </button>
        </div>
      </div>
    </div>
  );
};
