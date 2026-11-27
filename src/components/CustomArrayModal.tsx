import React, { useState } from 'react';
import { X, Check, HelpCircle } from 'lucide-react';

interface CustomArrayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newArray: number[]) => void;
  currentArray: number[];
}

export const CustomArrayModal: React.FC<CustomArrayModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  currentArray,
}) => {
  const [inputValue, setInputValue] = useState(currentArray.join(', '));
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApply = () => {
    // Parse comma or space separated numbers
    const parts = inputValue.split(/[\s,]+/).filter((p) => p.trim() !== '');
    if (parts.length < 3) {
      setErrorMsg('Masukkan minimal 3 angka.');
      return;
    }
    if (parts.length > 50) {
      setErrorMsg('Maksimal 50 angka untuk visualisasi optimal.');
      return;
    }

    const numbers: number[] = [];
    for (const part of parts) {
      const num = parseInt(part, 10);
      if (isNaN(num)) {
        setErrorMsg(`"${part}" bukan angka valid.`);
        return;
      }
      if (num < 1 || num > 999) {
        setErrorMsg(`Angka harus berada di antara 1 dan 999 (terdapat: ${num}).`);
        return;
      }
      numbers.push(num);
    }

    setErrorMsg(null);
    onSubmit(numbers);
    onClose();
  };

  const samplePresets = [
    { label: 'Kasus Klasik (7 Elemen)', values: [64, 34, 25, 12, 22, 11, 90] },
    { label: 'Banyak Duplikat', values: [30, 10, 50, 30, 20, 10, 50, 20] },
    { label: 'Pola V (Worst Case)', values: [90, 70, 50, 20, 10, 30, 60, 80] },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">Input Array Kustom</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Field */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-300 font-medium">
            Masukkan angka dipisahkan koma atau spasi (3 – 50 angka, nilai 1 – 999):
          </label>
          <textarea
            rows={3}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setErrorMsg(null);
            }}
            placeholder="contoh: 45, 12, 85, 32, 89, 39, 69, 44"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-slate-100 font-mono focus:outline-none focus:border-cyan-400"
          />
          {errorMsg && <p className="text-xs text-rose-400 font-medium">{errorMsg}</p>}
        </div>

        {/* Quick Sample Presets */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-cyan-400" />
            Contoh Dataset Edukasi:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {samplePresets.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setInputValue(sample.values.join(', '));
                  setErrorMsg(null);
                }}
                className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow-md shadow-cyan-500/25 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            Terapkan Array
          </button>
        </div>
      </div>
    </div>
  );
};
