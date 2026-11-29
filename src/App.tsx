import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ChaseScene, SceneMode } from './three/ChaseScene';
import { TitleScreen } from './components/TitleScreen';
import { LevelSelectScreen } from './components/LevelSelectScreen';
import { AnsweredRecord, GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';
import {
  DifficultyLevel,
  LEVEL_CONFIGS,
  ProcedureQuestion,
  pickQuestionsForLevel,
} from './data/questions';
import { soundFX } from './utils/sound';

export default function App() {
  const [screen, setScreen] = useState<SceneMode>('title');
  const [level, setLevel] = useState<DifficultyLevel>('sedang');
  const [questions, setQuestions] = useState<ProcedureQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [speedKmh, setSpeedKmh] = useState(120);
  const [policeProximity, setPoliceProximity] = useState(0.28);
  const [targetLane, setTargetLane] = useState<-1 | 0 | 1>(0);
  const [cratesVisible, setCratesVisible] = useState(false);
  const [cratesGeneration, setCratesGeneration] = useState(0);
  const [crateUnlocked, setCrateUnlocked] = useState(false);
  const [boostSignal, setBoostSignal] = useState(0);
  const [penaltySignal, setPenaltySignal] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    message: string;
  } | null>(null);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);
  const [escaped, setEscaped] = useState(true);
  const [endReason, setEndReason] = useState<'finished' | 'caught' | 'timeout'>('finished');
  const [muted, setMuted] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, []);

  const toggleMute = () => {
    const next = !muted;
    soundFX.muted = next;
    setMuted(next);
    if (!next) soundFX.playClick();
  };

  const startLevel = useCallback((chosenLevel: DifficultyLevel) => {
    clearAdvanceTimer();
    soundFX.playClick();
    const cfg = LEVEL_CONFIGS[chosenLevel];
    const picked = pickQuestionsForLevel(chosenLevel, 5);
    setLevel(chosenLevel);
    setQuestions(picked);
    setCurrentIndex(0);
    setScore(0);
    setCorrectCount(0);
    setTimeLeft(cfg.timeSeconds);
    setSpeedKmh(120);
    setPoliceProximity(0.28);
    setTargetLane(0);
    setCratesVisible(true);
    setCratesGeneration((g) => g + 1);
    setCrateUnlocked(false);
    setFeedback(null);
    setRecords([]);
    setEscaped(true);
    setEndReason('finished');
    setScreen('playing');
  }, []);

  // Countdown timer & subtle police creep during active gameplay
  useEffect(() => {
    if (screen !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearAdvanceTimer();
          soundFX.playWrongSiren();
          setEscaped(false);
          setEndReason('timeout');
          setScreen('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen]);

  const handleChangeLane = useCallback((lane: -1 | 0 | 1) => {
    setTargetLane((prev) => {
      if (prev !== lane) soundFX.playSteer();
      return lane;
    });
  }, []);

  const handleCrateCollected = useCallback(() => {
    soundFX.playCratePickup();
    setCrateUnlocked(true);
    setCratesVisible(false);
    setScore((prev) => prev + 100);
  }, []);

  const handleAnswer = useCallback(
    (choiceIndex: 0 | 1 | 2) => {
      if (feedback || screen !== 'playing') return;
      const q = questions[currentIndex];
      if (!q) return;

      const cfg = LEVEL_CONFIGS[level];
      const isCorrect = choiceIndex === q.correctIndex;
      const newRecord: AnsweredRecord = {
        question: q,
        selectedIndex: choiceIndex,
        isCorrect,
      };

      setRecords((prev) => [...prev, newRecord]);
      setCratesVisible(false);

      let nextPolice = policeProximity;
      let nextScore = score;

      if (isCorrect) {
        soundFX.playCorrectTurbo();
        const bonus = cfg.basePoints + (crateUnlocked ? 100 : 0);
        nextScore = score + bonus;
        nextPolice = Math.max(0.12, policeProximity - 0.14);
        setScore(nextScore);
        setCorrectCount((c) => c + 1);
        setSpeedKmh(185);
        setPoliceProximity(nextPolice);
        setBoostSignal((s) => s + 1);
        setFeedback({
          type: 'correct',
          message: `Benar! Nitro Turbo Aktif (+${bonus} poin)`,
        });
      } else {
        soundFX.playWrongSiren();
        nextPolice = Math.min(1, policeProximity + 0.28 * cfg.policeAggression);
        setSpeedKmh(85);
        setPoliceProximity(nextPolice);
        setPenaltySignal((s) => s + 1);
        setFeedback({
          type: 'wrong',
          message: 'Kurang tepat! Mobil polisi semakin mendekat!',
        });
      }

      clearAdvanceTimer();
      advanceTimerRef.current = window.setTimeout(() => {
        if (nextPolice >= 0.99) {
          setEscaped(false);
          setEndReason('caught');
          setScreen('result');
          return;
        }

        if (currentIndex + 1 >= questions.length) {
          const timeBonus = timeLeft * 12;
          setScore((prev) => prev + timeBonus);
          setEscaped(true);
          setEndReason('finished');
          soundFX.playVictory();
          setScreen('result');
          return;
        }

        setCurrentIndex((idx) => idx + 1);
        setSpeedKmh(120);
        setFeedback(null);
        setCrateUnlocked(false);
        setCratesVisible(true);
        setCratesGeneration((g) => g + 1);
      }, 1250);
    },
    [
      feedback,
      screen,
      questions,
      currentIndex,
      level,
      policeProximity,
      score,
      crateUnlocked,
      timeLeft,
    ]
  );

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-slate-950">
      {/* Persistent 3D Three.js World */}
      <ChaseScene
        mode={screen}
        targetLane={targetLane}
        cratesVisible={cratesVisible}
        cratesGeneration={cratesGeneration}
        boostSignal={boostSignal}
        penaltySignal={penaltySignal}
        policeProximity={policeProximity}
        escaped={escaped}
        onCrateCollected={handleCrateCollected}
        onSelectLane={handleChangeLane}
      />

      {/* Discreet Audio Toggle (top-right when not colliding with playing timer) */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
        className={`fixed z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-slate-950/85 text-white shadow-lg transition-transform hover:scale-105 cursor-pointer ${
          screen === 'playing' ? 'bottom-4 left-1/2 -translate-x-1/2 sm:bottom-5' : 'right-4 top-4'
        }`}
        title={muted ? 'Nyalakan Suara' : 'Matikan Suara'}
      >
        {muted ? <VolumeX className="h-5 w-5 text-slate-400" /> : <Volume2 className="h-5 w-5 text-sky-300" />}
      </button>

      {/* Screen 1: Halaman Judul */}
      {screen === 'title' && (
        <TitleScreen
          onStartGame={() => {
            soundFX.playClick();
            setScreen('dashboard');
          }}
        />
      )}

      {/* Screen 2: Dashboard (Pemilihan Level) */}
      {screen === 'dashboard' && (
        <LevelSelectScreen
          onSelectLevel={startLevel}
          onBackHome={() => {
            soundFX.playClick();
            setScreen('title');
          }}
        />
      )}

      {/* Screen 3: Halaman Permainan */}
      {screen === 'playing' && (
        <GameScreen
          level={level}
          questions={questions}
          currentIndex={currentIndex}
          score={score}
          correctCount={correctCount}
          timeLeft={timeLeft}
          speedKmh={speedKmh}
          policeProximity={policeProximity}
          crateUnlocked={crateUnlocked}
          targetLane={targetLane}
          feedback={feedback}
          onChangeLane={handleChangeLane}
          onAnswer={handleAnswer}
          onQuitToMenu={() => {
            clearAdvanceTimer();
            soundFX.playClick();
            setScreen('dashboard');
          }}
        />
      )}

      {/* Screen 4: Hasil Permainan */}
      {screen === 'result' && (
        <ResultScreen
          escaped={escaped}
          reason={endReason}
          score={score}
          correctCount={correctCount}
          totalQuestions={questions.length || 5}
          level={level}
          records={records}
          onMenuUtama={() => {
            soundFX.playClick();
            setScreen('title');
          }}
          onMainLagi={() => startLevel(level)}
        />
      )}
    </main>
  );
}
