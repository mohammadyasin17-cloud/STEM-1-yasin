import { useState } from 'react';
import { GraduationCap, Home, Info, Star, X } from 'lucide-react';
import { DifficultyLevel, LEVEL_CONFIGS } from '../data/questions';

interface LevelSelectScreenProps {
  onSelectLevel: (level: DifficultyLevel) => void;
  onBackHome: () => void;
}

const LEVEL_ORDER: DifficultyLevel[] = ['mudah', 'sedang', 'sulit'];

export function LevelSelectScreen({
  onSelectLevel,
  onBackHome,
}: LevelSelectScreenProps) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="relative z-10 flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 sm:py-8">
      {/* Top Navy Banner matching Storyboard Panel 2 */}
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <div className="flex items-center gap-3 rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-blue-800 via-blue-900 to-slate-900 px-7 py-3 shadow-[0_6px_20px_rgba(2,6,23,0.65)]">
          <GraduationCap className="h-7 w-7 text-amber-300 shrink-0" />
          <h2 className="font-display text-xl font-extrabold tracking-wide text-white sm:text-2xl whitespace-nowrap">
            Pilih Level Permainan
          </h2>
        </div>
      </div>

      {/* 3 Level Cards Grid matching Storyboard Panel 2 */}
      <div className="mx-auto my-6 grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
        {LEVEL_ORDER.map((lvlKey) => {
          const cfg = LEVEL_CONFIGS[lvlKey];
          return (
            <button
              key={cfg.id}
              type="button"
              onClick={() => onSelectLevel(cfg.id)}
              className={`group flex flex-col overflow-hidden rounded-2xl border-[3px] ${cfg.borderColor} bg-slate-900/95 text-left shadow-[0_12px_30px_rgba(2,6,23,0.7)] transition-transform duration-150 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(2,6,23,0.85)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer`}
            >
              {/* Colored Level Header */}
              <div
                className={`bg-gradient-to-b ${cfg.headerGradient} px-4 py-3 text-center border-b-2 border-white/25`}
              >
                <span className="font-display text-2xl font-extrabold text-white arcade-text-shadow">
                  {cfg.label}
                </span>
              </div>

              {/* Scenic Highway Mini-Backdrop + Stars */}
              <div className="relative flex h-36 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-500 px-4">
                {/* Road perspective SVG matching Storyboard Panel 2 card art */}
                <svg
                  viewBox="0 0 220 110"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="220" height="65" fill="#7dd3fc" opacity="0.55" />
                  {/* Distant skyline silhouettes */}
                  <rect x="12" y="28" width="18" height="36" fill="#3b82f6" opacity="0.45" />
                  <rect x="34" y="18" width="22" height="46" fill="#2563eb" opacity="0.4" />
                  <rect x="162" y="24" width="20" height="40" fill="#2563eb" opacity="0.45" />
                  <rect x="186" y="14" width="22" height="50" fill="#1d4ed8" opacity="0.4" />
                  {/* Grass shoulders */}
                  <rect x="0" y="64" width="220" height="46" fill="#16a34a" />
                  {/* Perspective Highway */}
                  <polygon points="88,64 132,64 190,110 30,110" fill="#334155" />
                  <line x1="88" y1="64" x2="30" y2="110" stroke="#e2e8f0" strokeWidth="2.5" />
                  <line x1="132" y1="64" x2="190" y2="110" stroke="#e2e8f0" strokeWidth="2.5" />
                  <line
                    x1="110"
                    y1="66"
                    x2="110"
                    y2="110"
                    stroke="#f8fafc"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* Gold Stars */}
                <div className="relative z-10 flex items-center justify-center gap-2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] transition-transform duration-150 group-hover:scale-110">
                  {Array.from({ length: cfg.stars }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-10 w-10 fill-yellow-400 text-amber-700 stroke-[1.75]"
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Description Footer */}
              <div className="flex flex-1 flex-col justify-between bg-slate-900 px-4 py-3.5 text-center border-t border-white/10">
                <p className="text-sm font-semibold leading-snug text-slate-100">
                  {cfg.description}
                </p>
                <div className="mt-2.5 flex items-center justify-center gap-3 text-xs font-medium text-sky-300 font-mono-tabular">
                  <span>5 Soal</span>
                  <span aria-hidden="true">·</span>
                  <span>{cfg.timeSeconds} Detik</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Navigation Buttons matching Storyboard Panel 2 */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="flex items-center gap-2.5 rounded-xl border-2 border-sky-300 bg-gradient-to-b from-blue-600 to-blue-900 px-5 py-2.5 font-display text-base font-bold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <Home className="h-5 w-5" />
          <span>Menu Utama</span>
        </button>

        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className="flex items-center gap-2.5 rounded-xl border-2 border-sky-300 bg-gradient-to-b from-blue-600 to-blue-900 px-5 py-2.5 font-display text-base font-bold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <Info className="h-5 w-5" />
          <span>Petunjuk</span>
        </button>
      </div>

      {/* Petunjuk / How-to-Play Modal */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="petunjuk-title"
        >
          <div className="w-full max-w-lg rounded-2xl border-2 border-sky-400 bg-slate-900 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2.5">
                <Info className="h-6 w-6 text-sky-400" />
                <h3 id="petunjuk-title" className="font-display text-xl font-bold">
                  Petunjuk Permainan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Tutup petunjuk"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
              <p>
                <strong className="text-amber-300">1. Kemudikan Mobil Sport 3D:</strong>{' '}
                Gunakan tombol panah <strong>Kiri / Kanan</strong>, huruf{' '}
                <strong>A / D</strong>, atau ketuk lajur jalan untuk berpindah jalur.
              </p>
              <p>
                <strong className="text-amber-300">2. Tabrak Kotak Tanda Tanya (?):</strong>{' '}
                Arahkan mobil ke kotak emas bertanda <strong>?</strong> di jalan raya untuk
                membuka soal dan meraih bonus poin.
              </p>
              <p>
                <strong className="text-amber-300">3. Jawab Cepat &amp; Tepat:</strong>{' '}
                Pilih jawaban <strong>A</strong>, <strong>B</strong>, atau{' '}
                <strong>C</strong> pada kartu soal (atau tekan angka 1 / 2 / 3). Jawaban
                benar menyalakan <strong>Nitro Biru</strong> dan menjauhkanmu dari mobil
                polisi!
              </p>
              <p>
                <strong className="text-amber-300">4. Hindari Polisi:</strong>{' '}
                Jawaban yang salah memperlambat laju mobil sehingga polisi mendekat.
                Selesaikan seluruh 5 pertanyaan sebelum waktu habis untuk menang!
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-emerald-400 cursor-pointer"
              >
                Siap Bermain!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
