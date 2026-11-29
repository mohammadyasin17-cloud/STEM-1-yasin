import { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Home,
  RotateCcw,
  Star,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { DifficultyLevel, LEVEL_CONFIGS } from '../data/questions';
import { AnsweredRecord } from './GameScreen';

interface ResultScreenProps {
  escaped: boolean;
  reason: 'finished' | 'caught' | 'timeout';
  score: number;
  correctCount: number;
  totalQuestions: number;
  level: DifficultyLevel;
  records: AnsweredRecord[];
  onMenuUtama: () => void;
  onMainLagi: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

export function ResultScreen({
  escaped,
  reason,
  score,
  correctCount,
  totalQuestions,
  level,
  records,
  onMenuUtama,
  onMainLagi,
}: ResultScreenProps) {
  const [showReview, setShowReview] = useState(false);
  const levelCfg = LEVEL_CONFIGS[level];

  const strukturRecords = records.filter(
    (r) => r.question.topic === 'Struktur Teks Prosedur'
  );
  const kebahasaanRecords = records.filter(
    (r) => r.question.topic === 'Kebahasaan Teks Prosedur'
  );

  const strukturMastered =
    strukturRecords.length === 0 ||
    strukturRecords.some((r) => r.isCorrect);
  const kebahasaanMastered =
    kebahasaanRecords.length === 0 ||
    kebahasaanRecords.some((r) => r.isCorrect);

  const bannerTitle = escaped ? 'Selamat!' : 'Tertangkap!';
  const subtitleText = escaped
    ? 'Kamu Berhasil Menghindari Kejaran Polisi dan Menjawab Pertanyaan dengan Benar!'
    : reason === 'timeout'
    ? 'Waktu Habis! Terus berlatih agar kamu bisa lolos dari kejaran polisi berikutnya!'
    : 'Mobil Polisi Berhasil Menyusul! Jawab lebih tepat lagi untuk menyalakan Nitro!';

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-between px-4 py-6 sm:px-8 sm:py-8">
      {/* Top Trophy + Checkered Flags + Red Ribbon Banner matching Storyboard Panel 4 */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="relative flex flex-col items-center">
          {/* Decorative Crossed Flags */}
          <div
            aria-hidden="true"
            className="absolute -left-16 top-2 hidden h-12 w-20 -rotate-12 rounded border-2 border-slate-900 shadow sm:block checkered-pattern"
          />
          <div
            aria-hidden="true"
            className="absolute -right-16 top-2 hidden h-12 w-20 rotate-12 rounded border-2 border-slate-900 shadow sm:block checkered-pattern"
          />

          {/* Golden Trophy */}
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-200 bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-600 shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
            <Trophy className="h-11 w-11 text-amber-950" />
          </div>

          {/* Red Ribbon */}
          <div
            className={`relative z-20 -mt-3 rounded-xl border-2 px-10 py-2 shadow-xl ${
              escaped
                ? 'border-amber-300 bg-gradient-to-b from-red-500 to-red-700'
                : 'border-slate-300 bg-gradient-to-b from-slate-700 to-slate-900'
            }`}
          >
            <h2 className="font-racing text-3xl font-extrabold italic tracking-wide text-yellow-300 sm:text-5xl arcade-text-shadow">
              {bannerTitle}
            </h2>
          </div>
        </div>

        {/* Subtitle Banner */}
        <div className="mt-3 rounded-xl border-2 border-sky-300/60 bg-slate-950/90 px-6 py-2.5 shadow-lg">
          <p className="font-display text-sm font-bold text-white sm:text-base">
            {subtitleText}
          </p>
        </div>
      </div>

      {/* Center Two-Column Summary Cards matching Storyboard Panel 4 */}
      <div className="mx-auto my-5 grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left Dark Navy Score Summary Card */}
        <div className="flex flex-col justify-center gap-4 rounded-2xl border-[3px] border-sky-400 bg-gradient-to-b from-blue-900/95 to-slate-950/95 p-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-3">
              <Star className="h-6 w-6 fill-yellow-400 text-amber-500 shrink-0" />
              <span className="font-display text-base font-bold text-slate-100">
                Skor Akhir
              </span>
            </div>
            <span className="font-mono-tabular text-2xl font-extrabold text-yellow-300">
              {score}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0" />
              <span className="font-display text-base font-bold text-slate-100">
                Jawaban Benar
              </span>
            </div>
            <span className="font-mono-tabular text-lg font-extrabold text-white">
              <span className="text-emerald-300">{correctCount}</span> dari{' '}
              {totalQuestions}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-6 w-6 text-amber-300 shrink-0" />
              <span className="font-display text-base font-bold text-slate-100">
                Level
              </span>
            </div>
            <span className="font-display text-lg font-extrabold text-sky-200">
              {levelCfg.label}
            </span>
          </div>
        </div>

        {/* Right Warm Yellow/Cream Mastery Card */}
        <div className="flex flex-col justify-between rounded-2xl border-[3px] border-amber-400 bg-amber-50/95 p-5 text-slate-900 shadow-2xl">
          <div>
            <div className="border-b-2 border-amber-200 pb-2">
              <h3 className="font-display text-lg font-extrabold text-amber-950">
                Materi yang Dikuasai:
              </h3>
            </div>

            <div className="mt-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    strukturMastered ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                />
                <div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    Struktur Teks Prosedur
                  </div>
                  <div className="text-xs font-medium text-slate-700">
                    (Judul, Tujuan, Langkah, Penutup)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    kebahasaanMastered ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                />
                <div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    Kebahasaan Teks Prosedur
                  </div>
                  <div className="text-xs font-medium text-slate-700">
                    (Kalimat Imperatif, Konjungsi, Kata Kerja)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3 Action Buttons matching Storyboard Panel 4 */}
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-3 sm:justify-between">
        <button
          type="button"
          onClick={onMenuUtama}
          className="flex items-center gap-2.5 rounded-xl border-2 border-sky-300 bg-gradient-to-b from-blue-500 to-blue-800 px-6 py-3 font-display text-base font-extrabold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <Home className="h-5 w-5" />
          <span>Menu Utama</span>
        </button>

        <button
          type="button"
          onClick={onMainLagi}
          className="flex items-center gap-2.5 rounded-xl border-2 border-emerald-200 bg-gradient-to-b from-emerald-400 to-green-700 px-7 py-3 font-display text-base font-extrabold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Main Lagi</span>
        </button>

        <button
          type="button"
          onClick={() => setShowReview(true)}
          className="flex items-center gap-2.5 rounded-xl border-2 border-purple-300 bg-gradient-to-b from-purple-500 to-indigo-800 px-6 py-3 font-display text-base font-extrabold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <BarChart3 className="h-5 w-5" />
          <span>Lihat Pembahasan</span>
        </button>
      </div>

      {/* Lihat Pembahasan Modal */}
      {showReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pembahasan-title"
        >
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border-2 border-purple-400 bg-slate-900 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 px-6 py-4">
              <div>
                <h3 id="pembahasan-title" className="font-display text-xl font-extrabold">
                  Pembahasan Soal Teks Prosedur
                </h3>
                <p className="text-xs text-slate-300">
                  Level {levelCfg.label} · {correctCount} dari {totalQuestions} jawaban benar
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReview(false)}
                aria-label="Tutup pembahasan"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
              {records.length === 0 ? (
                <p className="text-sm text-slate-300">
                  Belum ada soal yang sempat dijawab pada ronde ini.
                </p>
              ) : (
                records.map((rec, i) => (
                  <div
                    key={rec.question.id}
                    className="rounded-xl border border-slate-700 bg-slate-800/90 p-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-sky-300">
                        Soal {i + 1} · {rec.question.subtopic}
                      </span>
                      <span
                        className={`flex items-center gap-1 ${
                          rec.isCorrect ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {rec.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Benar
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" />
                            Kurang Tepat
                          </>
                        )}
                      </span>
                    </div>

                    <p className="mt-2 font-display text-sm font-bold text-white">
                      {rec.question.question}
                    </p>

                    <div className="mt-2 space-y-1 text-xs">
                      <p className="text-slate-300">
                        Jawabanmu:{' '}
                        <strong
                          className={
                            rec.isCorrect ? 'text-emerald-300' : 'text-rose-300'
                          }
                        >
                          {OPTION_LETTERS[rec.selectedIndex]}.{' '}
                          {rec.question.options[rec.selectedIndex]}
                        </strong>
                      </p>
                      {!rec.isCorrect && (
                        <p className="text-emerald-300">
                          Jawaban Benar:{' '}
                          <strong>
                            {OPTION_LETTERS[rec.question.correctIndex]}.{' '}
                            {rec.question.options[rec.question.correctIndex]}
                          </strong>
                        </p>
                      )}
                    </div>

                    <p className="mt-2.5 rounded-lg bg-slate-950/70 p-2.5 text-xs leading-relaxed text-slate-200">
                      <strong className="text-amber-300">Pembahasan:</strong>{' '}
                      {rec.question.explanation}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end border-t border-slate-700 px-6 py-3">
              <button
                type="button"
                onClick={() => setShowReview(false)}
                className="rounded-xl bg-purple-600 px-5 py-2 font-display text-sm font-bold text-white hover:bg-purple-500 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
