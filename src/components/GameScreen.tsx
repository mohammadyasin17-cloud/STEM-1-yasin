import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DifficultyLevel, LEVEL_CONFIGS, ProcedureQuestion } from '../data/questions';

export interface AnsweredRecord {
  question: ProcedureQuestion;
  selectedIndex: 0 | 1 | 2;
  isCorrect: boolean;
}

interface GameScreenProps {
  level: DifficultyLevel;
  questions: ProcedureQuestion[];
  currentIndex: number;
  score: number;
  correctCount: number;
  timeLeft: number;
  speedKmh: number;
  policeProximity: number;
  crateUnlocked: boolean;
  targetLane: -1 | 0 | 1;
  feedback: { type: 'correct' | 'wrong'; message: string } | null;
  onChangeLane: (lane: -1 | 0 | 1) => void;
  onAnswer: (choiceIndex: 0 | 1 | 2) => void;
  onQuitToMenu: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C'] as const;

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function GameScreen({
  level,
  questions,
  currentIndex,
  score,
  correctCount,
  timeLeft,
  speedKmh,
  policeProximity,
  crateUnlocked,
  targetLane,
  feedback,
  onChangeLane,
  onAnswer,
  onQuitToMenu,
}: GameScreenProps) {
  const currentQuestion = questions[currentIndex];
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  useEffect(() => {
    setSelectedChoice(null);
  }, [currentIndex]);

  // Keyboard shortcuts: Left/Right or A/D for steering, 1/2/3 for choices
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        onChangeLane(targetLane === 1 ? 0 : -1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        onChangeLane(targetLane === -1 ? 0 : 1);
      } else if (e.key === '1' && !feedback) {
        setSelectedChoice(0);
        onAnswer(0);
      } else if (e.key === '2' && !feedback) {
        setSelectedChoice(1);
        onAnswer(1);
      } else if (e.key === '3' && !feedback) {
        setSelectedChoice(2);
        onAnswer(2);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [targetLane, feedback, onChangeLane, onAnswer]);

  if (!currentQuestion) return null;

  // Needle angle for speedometer (-125deg at 0 km/h to +125deg at 220 km/h)
  const clampedSpeed = Math.min(220, Math.max(0, speedKmh));
  const needleAngle = -125 + (clampedSpeed / 220) * 250;
  const levelCfg = LEVEL_CONFIGS[level];

  const handlePickOption = (idx: 0 | 1 | 2) => {
    if (feedback) return;
    setSelectedChoice(idx);
    onAnswer(idx);
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col justify-between p-3 sm:p-5 pointer-events-none">
      {/* TOP HUD BAR matching Storyboard Panel 3 */}
      <div className="flex flex-wrap items-start justify-between gap-3 pointer-events-auto">
        {/* Top-Left Speedometer */}
        <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-500 bg-slate-950/90 px-3.5 py-2 shadow-xl">
          <div className="relative h-14 w-14 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="4"
              />
              <path
                d="M 18 76 A 40 40 0 1 1 82 76"
                fill="none"
                stroke="#334155"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 55 12 A 40 40 0 0 1 82 76"
                fill="none"
                stroke="#ef4444"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <g transform={`rotate(${needleAngle} 50 50)`}>
                <polygon points="48,50 52,50 50,15" fill="#facc15" />
                <circle cx="50" cy="50" r="6" fill="#e2e8f0" />
              </g>
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-mono-tabular text-2xl font-extrabold text-white">
              {speedKmh}
            </div>
            <div className="text-xs font-bold text-sky-300">km/jam</div>
          </div>
        </div>

        {/* Top-Center Score & Progress + Police Distance Indicator */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-4 rounded-xl border-2 border-sky-300 bg-gradient-to-b from-blue-800 to-slate-900 px-5 py-2 shadow-xl">
            <span className="font-display text-base font-extrabold text-white sm:text-lg font-mono-tabular whitespace-nowrap">
              Skor: <span className="text-yellow-300">{score}</span>
            </span>
            <span className="h-5 w-0.5 bg-sky-300/40" aria-hidden="true" />
            <span className="font-display text-base font-extrabold text-white sm:text-lg font-mono-tabular whitespace-nowrap">
              Benar:{' '}
              <span className="text-emerald-300">
                {correctCount}/{questions.length}
              </span>
            </span>
            <span className="hidden h-5 w-0.5 bg-sky-300/40 sm:inline-block" aria-hidden="true" />
            <span className="hidden text-xs font-bold text-sky-200 sm:inline whitespace-nowrap">
              Level {levelCfg.label}
            </span>
          </div>

          {/* Police Pursuit Proximity Bar */}
          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/85 px-3 py-1 text-xs">
            <ShieldAlert
              className={`h-3.5 w-3.5 ${
                policeProximity > 0.65 ? 'text-red-400' : 'text-sky-400'
              }`}
            />
            <span className="font-semibold text-slate-200 whitespace-nowrap">
              Jarak Polisi:
            </span>
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  policeProximity > 0.65
                    ? 'bg-red-500'
                    : policeProximity > 0.35
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
                style={{ width: `${Math.round(policeProximity * 100)}%` }}
              />
            </div>
            <span className="font-mono-tabular text-[11px] font-bold text-slate-300">
              {policeProximity > 0.65
                ? 'Bahaya!'
                : policeProximity > 0.35
                ? 'Waspada'
                : 'Aman'}
            </span>
          </div>
        </div>

        {/* Top-Right Timer & Exit */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 rounded-xl border-2 px-4 py-2 shadow-xl ${
              timeLeft <= 15
                ? 'border-red-300 bg-red-900/90 text-white'
                : 'border-slate-500 bg-slate-950/90 text-white'
            }`}
          >
            <Clock className="h-5 w-5 text-yellow-300 shrink-0" />
            <span className="font-mono-tabular text-xl font-extrabold tracking-wide">
              {formatTimer(timeLeft)}
            </span>
          </div>
          <button
            type="button"
            onClick={onQuitToMenu}
            className="rounded-xl border border-slate-500 bg-slate-900/90 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>

      {/* MIDDLE AREA: Left/Center clear for 3D Car & Crates; Right Side Question Card matching Storyboard Panel 3 */}
      <div className="my-auto flex flex-col items-end justify-center py-2">
        <div className="w-full max-w-sm rounded-2xl border-4 border-sky-400 bg-white/95 p-4 text-slate-900 shadow-[0_14px_34px_rgba(2,6,23,0.65)] pointer-events-auto">
          {/* Quiet Question Progress + Topic metadata */}
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-blue-700">
            <span>
              Soal {currentIndex + 1} dari {questions.length}
            </span>
            <span className="text-slate-500">{currentQuestion.topic}</span>
          </div>

          {/* Crate status notice */}
          {crateUnlocked && !feedback && (
            <div className="mb-2 flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 border border-amber-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <span>Kotak (?) terbuka! Bonus +100 siap diraih!</span>
            </div>
          )}

          {/* Question Text */}
          <h3 className="font-display text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
            {currentQuestion.question}
          </h3>

          {/* Options A, B, C */}
          <div className="mt-3.5 space-y-2.5">
            {currentQuestion.options.map((optionText, idx) => {
              const choiceIdx = idx as 0 | 1 | 2;
              const isSelected = selectedChoice === idx;
              const isCorrectOption = currentQuestion.correctIndex === idx;

              let rowStyle =
                'border-sky-200 bg-sky-50/90 hover:border-blue-500 hover:bg-sky-100 text-slate-900';
              let badgeStyle = 'bg-blue-700 text-white';

              if (feedback) {
                if (isCorrectOption) {
                  rowStyle =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400';
                  badgeStyle = 'bg-emerald-600 text-white';
                } else if (isSelected && feedback.type === 'wrong') {
                  rowStyle = 'border-red-500 bg-red-50 text-red-950';
                  badgeStyle = 'bg-red-600 text-white';
                } else {
                  rowStyle = 'border-slate-200 bg-slate-100/70 text-slate-500';
                  badgeStyle = 'bg-slate-400 text-white';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => handlePickOption(choiceIdx)}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 cursor-pointer disabled:cursor-default ${rowStyle}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold shadow-sm ${badgeStyle}`}
                  >
                    {OPTION_LABELS[idx]}
                  </span>
                  <span className="text-sm font-semibold leading-snug">
                    {optionText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant Turbo / Siren Feedback */}
          {feedback && (
            <div
              className={`mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold ${
                feedback.type === 'correct'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-red-600 text-white'
              }`}
            >
              <Zap className="h-4 w-4 shrink-0" />
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM ROW: Yellow Prompt Banner + Steering Controls */}
      <div className="flex flex-wrap items-end justify-between gap-3 pointer-events-auto">
        {/* Bottom-Left Yellow Instruction Card matching Storyboard Panel 3 */}
        <div className="flex max-w-xs items-center gap-2.5 rounded-2xl border-2 border-amber-800 bg-gradient-to-b from-yellow-300 to-amber-400 px-4 py-2.5 text-slate-950 shadow-xl">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-amber-600 shadow">
            <Lightbulb className="h-5 w-5" />
          </div>
          <p className="text-xs font-extrabold leading-snug sm:text-sm">
            {crateUnlocked
              ? 'Kotak terbuka! Pilih jawaban A, B, atau C!'
              : 'Pilih kotak tanda tanya di jalan untuk menjawab pertanyaan!'}
          </p>
        </div>

        {/* Touch / Click Lane Steering Controls */}
        <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-slate-950/85 p-1.5 shadow-xl">
          <button
            type="button"
            onClick={() => onChangeLane(-1)}
            aria-label="Belok ke lajur kiri"
            className={`flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
              targetLane === -1
                ? 'bg-sky-500 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Kiri</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeLane(0)}
            aria-label="Ke lajur tengah"
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
              targetLane === 0
                ? 'bg-sky-500 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            Tengah
          </button>
          <button
            type="button"
            onClick={() => onChangeLane(1)}
            aria-label="Belok ke lajur kanan"
            className={`flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
              targetLane === 1
                ? 'bg-sky-500 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <span>Kanan</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
