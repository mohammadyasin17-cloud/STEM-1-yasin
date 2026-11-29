import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/stemData';

interface Part4Props {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
}

export function Part4Quiz({
  isCompleted,
  onComplete,
  onBackHome,
}: Part4Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const selectedOption = answers[currentQ.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const answeredCount = Object.keys(answers).length;

  const correctCount = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (optionIdx: number) => {
    // Lock answer per question once selected so feedback is immediate and clear
    if (answers[currentQ.id] !== undefined) return;
    const nextAnswers = { ...answers, [currentQ.id]: optionIdx };
    setAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === totalQuestions) {
      onComplete();
    }
  };

  const handleNextOrFinish = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      if (answeredCount === totalQuestions) {
        onComplete();
      }
      setShowSummary(true);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 4 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi Pemahaman STEM</span>
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Kuis Evaluasi Misi Air Jernih (8 Soal)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pilih jawaban yang paling tepat pada setiap soal untuk mendapatkan umpan balik langsung.
          </p>
        </div>

        {isCompleted && (
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 shrink-0">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Bagian 4 Selesai</span>
          </div>
        )}
      </div>

      {!showSummary ? (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          {/* Question Progress Bar & Numbering */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono-tabular font-bold text-slate-900">
                Soal {currentIdx + 1} dari {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.conceptTag}</span>
            </div>

            <span className="font-mono-tabular text-xs text-slate-500">
              Terjawab: {answeredCount}/{totalQuestions}
            </span>
          </div>

          {/* 8-Step Segmented Progress Indicator */}
          <div className="mt-3 grid grid-cols-8 gap-1.5" aria-label="Progres nomor soal">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const ans = answers[q.id];
              const isCurrent = idx === currentIdx;
              const isAnswered = ans !== undefined;
              const isCorrect = ans === q.correctIndex;

              let barColor = 'bg-slate-200';
              if (isAnswered) {
                barColor = isCorrect ? 'bg-emerald-500' : 'bg-red-400';
              } else if (isCurrent) {
                barColor = 'bg-sky-600';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Buka Soal ${idx + 1}`}
                  className={`h-2 rounded-full transition-colors cursor-pointer ${barColor} ${
                    isCurrent ? 'ring-2 ring-sky-600 ring-offset-1' : ''
                  }`}
                />
              );
            })}
          </div>

          {/* Question Text */}
          <h2 className="mt-6 font-display text-lg sm:text-xl font-bold leading-snug text-slate-900">
            {currentQ.question}
          </h2>

          {/* Answer Options */}
          <div className="mt-5 space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isPicked = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let containerStyle =
                'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/30';
              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  containerStyle = 'border-emerald-500 bg-emerald-50/80';
                } else if (isPicked && !isCorrect) {
                  containerStyle = 'border-red-400 bg-red-50/80';
                } else {
                  containerStyle = 'border-slate-200 bg-slate-50/60 opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnsweredCurrent}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors ${
                    hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                  } ${containerStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold shrink-0 mt-0.5 ${
                        hasAnsweredCurrent && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : hasAnsweredCurrent && isPicked && !isCorrect
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {optionLetters[idx]}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-800">
                      {opt}
                    </span>
                  </div>

                  {hasAnsweredCurrent && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {hasAnsweredCurrent && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback Box */}
          {hasAnsweredCurrent && (
            <div
              role="status"
              className={`mt-5 rounded-xl border p-4 ${
                selectedOption === currentQ.correctIndex
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wide">
                {selectedOption === currentQ.correctIndex
                  ? 'Jawaban Benar'
                  : `Kurang Tepat · Jawaban Benar: ${optionLetters[currentQ.correctIndex]}`}
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Question Navigation Footer */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Soal Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2">
              {answeredCount === totalQuestions && (
                <button
                  type="button"
                  onClick={() => setShowSummary(true)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  Lihat Ringkasan Skor
                </button>
              )}

              <button
                type="button"
                onClick={handleNextOrFinish}
                disabled={!hasAnsweredCurrent}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-45 transition-colors cursor-pointer"
              >
                <span>
                  {currentIdx < totalQuestions - 1
                    ? 'Soal Berikutnya'
                    : 'Selesai & Lihat Skor'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Final Score & Review Summary */
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Hasil Evaluasi Pemahaman
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  {correctCount >= 6
                    ? 'Luar biasa! Kamu menguasai prinsip pencemaran air dan rekayasa filter sederhana.'
                    : 'Bagus sudah menyelesaikan seluruh soal. Tinjau kembali pembahasan di bawah untuk memperkuat konsep.'}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className="text-xs text-slate-500">Skor Akhir</p>
              <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                {correctCount} / {totalQuestions}{' '}
                <span className="text-sm font-medium text-slate-500">
                  ({Math.round((correctCount / totalQuestions) * 100)}%)
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const userAns = answers[q.id];
              const isOk = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-semibold text-slate-500">
                      Soal {idx + 1} · {q.conceptTag}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                        isOk ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {isOk ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Perlu Tinjau</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {q.question}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    <strong>Pembahasan: </strong>
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </section>
      )}

      {/* Bottom Navigation Strip */}
      {!showSummary && (
        <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      )}
    </main>
  );
}
