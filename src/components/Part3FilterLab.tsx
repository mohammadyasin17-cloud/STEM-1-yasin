import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  FlaskConical,
  Play,
  RotateCcw,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { FILTER_MATERIALS, FilterMaterial, MaterialId } from '../data/stemData';

interface Part3Props {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

interface SimulationResult {
  passed: boolean;
  clogged: boolean;
  leakedMedia: boolean;
  finalNTU: number;
  odorResult: 'Tidak Berbau' | 'Sedikit Berbau' | 'Masih Berbau Menyengat';
  flowRateLabel: 'Lancar Optimal' | 'Lambat' | 'Tersumbat (Macet)';
  clarityLabel: 'Jernih (Lolos Uji)' | 'Agak Keruh' | 'Keruh / Kotor';
  beakerHex: string;
  totalCost: number;
  diagnosisTitle: string;
  diagnosisDetail: string;
}

function getMaterial(id: MaterialId | null): FilterMaterial | undefined {
  if (!id) return undefined;
  return FILTER_MATERIALS.find((m) => m.id === id);
}

function evaluateBottleFilter(layers: (MaterialId | null)[]): SimulationResult {
  const filled = layers.filter((l): l is MaterialId => l !== null);
  const totalCost = filled.reduce(
    (sum, id) => sum + (getMaterial(id)?.costRupiah ?? 0),
    0
  );

  const topLayer = layers[0];
  const bottomLayer = layers[4];
  const hasKerikil = filled.includes('kerikil');
  const hasPasirKasar = filled.includes('pasir-kasar');
  const hasPasirHalus = filled.includes('pasir-halus');
  const hasArang = filled.includes('arang-aktif');
  const hasKapasOrIjukBottom = bottomLayer === 'kapas' || bottomLayer === 'ijuk';

  // Case 1: Top layer clogged immediately by fine pores
  if (topLayer === 'kapas' || topLayer === 'pasir-halus') {
    return {
      passed: false,
      clogged: true,
      leakedMedia: false,
      finalNTU: 88,
      odorResult: 'Masih Berbau Menyengat',
      flowRateLabel: 'Tersumbat (Macet)',
      clarityLabel: 'Keruh / Kotor',
      beakerHex: '#8C7254',
      totalCost,
      diagnosisTitle: 'Aliran Tersumbat di Lapisan 1!',
      diagnosisDetail:
        topLayer === 'kapas'
          ? 'Kapas memiliki serat sangat rapat. Jika diletakkan di lapisan paling atas, lumpur sungai langsung menyumbat pori kapas sehingga air menggenang.'
          : 'Pasir halus di lapisan paling atas langsung tertutup lumpur kasar. Letakkan kerikil atau ijuk di Lapisan 1 untuk menyaring kotoran besar terlebih dahulu.',
    };
  }

  // Case 2: Bottom layer doesn't hold fine media
  if (!hasKapasOrIjukBottom) {
    return {
      passed: false,
      clogged: false,
      leakedMedia: true,
      finalNTU: 54,
      odorResult: hasArang ? 'Sedikit Berbau' : 'Masih Berbau Menyengat',
      flowRateLabel: 'Lancar Optimal',
      clarityLabel: 'Keruh / Kotor',
      beakerHex: bottomLayer === 'arang-aktif' ? '#475569' : '#9E8565',
      totalCost,
      diagnosisTitle: 'Media Halus Hanyut ke Gelas Penampung!',
      diagnosisDetail:
        'Lapisan 5 (paling bawah dekat tutup botol) memerlukan Kapas/Kasa atau Ijuk sebagai penahan agar butiran pasir maupun serbuk arang tidak ikut keluar mengotori air hasil.',
    };
  }

  // Evaluate filtration score for valid top & bottom boundaries
  let ntu = 96;
  if (hasKerikil || topLayer === 'ijuk') ntu -= 18;
  if (hasPasirKasar) ntu -= 22;
  if (hasPasirHalus) ntu -= 34;
  if (hasArang) ntu -= 10;
  if (bottomLayer === 'kapas') ntu -= 9;
  else if (bottomLayer === 'ijuk') ntu -= 5;

  // Check if coarse-to-fine ordering is sensible (kerikil before pasir-halus)
  const kerikilIdx = layers.indexOf('kerikil');
  const pasirHalusIdx = layers.indexOf('pasir-halus');
  const goodGradient =
    kerikilIdx === -1 || pasirHalusIdx === -1 || kerikilIdx < pasirHalusIdx;

  if (!goodGradient) {
    ntu += 14;
  }

  const finalNTU = Math.max(2.1, Number(ntu.toFixed(1)));

  // Case 3: Clear enough physically, but missing Arang Aktif -> still smelly
  if (!hasArang) {
    return {
      passed: false,
      clogged: false,
      leakedMedia: false,
      finalNTU: Math.max(finalNTU, 7.5),
      odorResult: 'Masih Berbau Menyengat',
      flowRateLabel: 'Lancar Optimal',
      clarityLabel: finalNTU <= 12 ? 'Agak Keruh' : 'Keruh / Kotor',
      beakerHex: '#BAE6FD',
      totalCost,
      diagnosisTitle: 'Air Cukup Bening, Tetapi Masih Berbau!',
      diagnosisDetail:
        'Lumpur sudah tersaring secara mekanis, tetapi tanpa Arang Aktif molekul bau sabun dan warna terlarut tidak teradsorpsi. Tambahkan Arang Aktif pada susunanmu.',
    };
  }

  // Case 4: Has Arang Aktif, but lacking fine sand/silt filtration
  if (finalNTU > 5) {
    return {
      passed: false,
      clogged: false,
      leakedMedia: false,
      finalNTU,
      odorResult: 'Sedikit Berbau',
      flowRateLabel: 'Lancar Optimal',
      clarityLabel: 'Agak Keruh',
      beakerHex: '#93C5FD',
      totalCost,
      diagnosisTitle: 'Kekeruhan Belum Mencapai Batas Jernih (< 5 NTU)',
      diagnosisDetail:
        !hasPasirHalus
          ? 'Kamu belum memakai Pasir Halus untuk menjebak partikel koloid kecil. Coba susun dari kasar ke halus: Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif → Kapas.'
          : 'Susunan pori belum berurutan dari kasar ke halus (Kerikil harus berada di atas Pasir Halus agar penyaringan bertingkat bekerja maksimal).',
    };
  }

  // Case 5: Passed! Clean (< 5 NTU) and odor-free
  return {
    passed: true,
    clogged: false,
    leakedMedia: false,
    finalNTU,
    odorResult: 'Tidak Berbau',
    flowRateLabel: 'Lancar Optimal',
    clarityLabel: 'Jernih (Lolos Uji)',
    beakerHex: '#E0F2FE',
    totalCost,
    diagnosisTitle: 'Berhasil! Air Sungai Menjadi Jernih & Tidak Berbau',
    diagnosisDetail:
      'Susunan bertingkatmu bekerja efektif: lapisan atas menahan kotoran kasar, lapisan tengah menyaring lumpur halus, arang aktif mengadsorpsi bau & warna, dan lapisan bawah menahan media agar tidak hanyut.',
  };
}

export function Part3FilterLab({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Part3Props) {
  const [layers, setLayers] = useState<(MaterialId | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [isTesting, setIsTesting] = useState(false);
  const [flowStep, setFlowStep] = useState<number>(0); // 0 idle, 1..5 layers, 6 beaker
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [errorPrompt, setErrorPrompt] = useState<string | null>(null);

  const filledCount = layers.filter((l) => l !== null).length;
  const currentCost = layers.reduce(
    (sum, id) => sum + (getMaterial(id)?.costRupiah ?? 0),
    0
  );

  // Animate water descending through layers
  useEffect(() => {
    if (!isTesting) return;
    if (flowStep >= 6) {
      const evaluated = evaluateBottleFilter(layers);
      setResult(evaluated);
      setIsTesting(false);
      if (evaluated.passed) {
        onComplete();
      }
      return;
    }

    const timer = window.setTimeout(() => {
      // If clogged at layer 1, stop visually at step 2
      if (flowStep === 1 && (layers[0] === 'kapas' || layers[0] === 'pasir-halus')) {
        const evaluated = evaluateBottleFilter(layers);
        setResult(evaluated);
        setIsTesting(false);
        return;
      }
      setFlowStep((s) => s + 1);
    }, 320);

    return () => window.clearTimeout(timer);
  }, [isTesting, flowStep, layers, onComplete]);

  const handleAssignMaterial = (matId: MaterialId) => {
    setErrorPrompt(null);
    setResult(null);
    setFlowStep(0);
    setLayers((prev) => {
      const next = [...prev];
      next[activeSlot] = matId;
      return next;
    });
    // Automatically advance active slot to next empty or next slot
    setActiveSlot((prev) => (prev < 4 ? prev + 1 : prev));
  };

  const handleSwapLayer = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target > 4) return;
    setResult(null);
    setFlowStep(0);
    setLayers((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
    setActiveSlot(target);
  };

  const handleClearSlot = (index: number) => {
    setResult(null);
    setFlowStep(0);
    setLayers((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
    setActiveSlot(index);
  };

  const handleResetAll = () => {
    setIsTesting(false);
    setFlowStep(0);
    setResult(null);
    setErrorPrompt(null);
    setLayers([null, null, null, null, null]);
    setActiveSlot(0);
  };

  const handleRunTest = () => {
    if (filledCount < 5) {
      setErrorPrompt(
        `Masih ada ${5 - filledCount} lapisan kosong. Lengkapi kelima lapisan filter di botol sebelum menguji aliran air.`
      );
      return;
    }
    setErrorPrompt(null);
    setResult(null);
    setFlowStep(1);
    setIsTesting(true);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 3 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Rekayasa Teknik &amp; Matematika Biaya</span>
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Laboratorium Perakitan Filter Botol 5 Lapisan
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Rancang filter air dari botol plastik bekas dengan menyusun 5 lapisan bahan murah secara tepat (dari Lapisan 1 paling atas hingga Lapisan 5 paling bawah), lalu uji hasilnya.
          </p>
        </div>

        {isCompleted && (
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 shrink-0">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Bagian 3 Selesai</span>
          </div>
        )}
      </div>

      {/* Two-Zone Lab Stage */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone (5 cols): Visual Bottle Filter Assembly & Beaker Output */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-sky-700 shrink-0" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Purwarupa Botol Filter 1,5 L
                </h2>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                Terisi: {filledCount}/5
              </span>
            </div>

            {/* Interactive SVG Bottle Column */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex justify-center">
              <svg
                viewBox="0 0 320 440"
                className="w-full max-w-[300px] h-auto select-none"
                role="img"
                aria-label="Diagram perakitan filter botol plastik lima lapisan dan gelas penampung"
              >
                {/* Top Raw Water Pouring Input */}
                <rect
                  x="76"
                  y="14"
                  width="168"
                  height="40"
                  rx="6"
                  fill="#8C7254"
                  opacity={flowStep >= 1 ? 0.95 : 0.45}
                />
                <text x="160" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                  Air Sungai Titik D (96 NTU)
                </text>

                {/* Bottle Outline (Inverted 1.5L bottle) */}
                <path
                  d="M 70 46 L 70 278 L 132 322 L 132 342 L 188 342 L 188 322 L 250 278 L 250 46"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />

                {/* 5 Interactive Layer Slots inside Bottle */}
                {layers.map((matId, idx) => {
                  const mat = getMaterial(matId);
                  const yTop = 58 + idx * 43;
                  const isActive = activeSlot === idx;
                  const waterReached = flowStep >= idx + 1;

                  return (
                    <g
                      key={idx}
                      onClick={() => setActiveSlot(idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="76"
                        y={yTop}
                        width="168"
                        height="39"
                        rx="5"
                        fill={mat ? mat.colorHex : '#F1F5F9'}
                        stroke={isActive ? '#0284C7' : '#CBD5E1'}
                        strokeWidth={isActive ? 2.5 : 1}
                        strokeDasharray={mat ? undefined : '4 3'}
                      />
                      {/* Subtle water tint overlay when water flows through */}
                      {waterReached && mat && (
                        <rect
                          x="76"
                          y={yTop}
                          width="168"
                          height="39"
                          rx="5"
                          fill="#0EA5E9"
                          opacity="0.18"
                        />
                      )}
                      <text
                        x="160"
                        y={yTop + 23}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={
                          mat
                            ? mat.id === 'arang-aktif' || mat.id === 'ijuk'
                              ? '#FFFFFF'
                              : '#0F172A'
                            : '#64748B'
                        }
                      >
                        {mat
                          ? `${idx + 1}. ${mat.shortName}`
                          : `Lapisan ${idx + 1} (Kosong)`}
                      </text>
                    </g>
                  );
                })}

                {/* Bottle Neck & Drip */}
                <rect x="138" y="338" width="44" height="10" rx="2" fill="#CBD5E1" />

                {/* Falling Drops into Beaker */}
                {flowStep >= 5 && !(result?.clogged) && (
                  <g>
                    <circle
                      cx="160"
                      cy={flowStep === 5 ? 360 : 374}
                      r="4"
                      fill={result ? result.beakerHex : '#38BDF8'}
                      stroke="#0284C7"
                      strokeWidth="0.8"
                    />
                  </g>
                )}

                {/* Collection Beaker at Bottom */}
                <path
                  d="M 102 362 L 108 426 L 212 426 L 218 362"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                {/* Water inside Beaker */}
                {(flowStep >= 6 || result) && !result?.clogged && (
                  <path
                    d="M 107 386 L 110 424 L 210 424 L 213 386 Z"
                    fill={result?.beakerHex ?? '#BAE6FD'}
                    opacity="0.9"
                  />
                )}
                <text
                  x="160"
                  y="412"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  {result?.clogged
                    ? 'Tidak Menetes (Macet)'
                    : result
                      ? `${result.finalNTU} NTU`
                      : 'Gelas Penampung'}
                </text>
              </svg>
            </div>
          </div>

          {/* Primary Action Controls under Bottle */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
            <div className="text-xs text-slate-600">
              Total Biaya Bahan:{' '}
              <strong className="font-mono-tabular text-sm text-slate-900">
                Rp {currentCost.toLocaleString('id-ID')}
              </strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleRunTest}
                disabled={isTesting}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4" />
                <span>{isTesting ? 'Mengalirkan Air...' : 'Uji Penyaringan Air'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right Zone (7 cols): Layer Builder + Material Palette + Live Evaluation */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Step 1: 5-Slot Layer List */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Susun Urutan 5 Lapisan Filter
              </h2>
              <span className="text-xs text-slate-500">
                Klik slot lalu pilih bahan di bawah
              </span>
            </div>

            <div className="space-y-2">
              {layers.map((matId, idx) => {
                const mat = getMaterial(matId);
                const isSelected = activeSlot === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/70'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveSlot(idx)}
                      className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-slate-500 w-20 shrink-0">
                        Lapisan {idx + 1}
                        {idx === 0 ? ' (Atas)' : idx === 4 ? ' (Bawah)' : ''}
                      </span>
                      {mat ? (
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-3.5 w-3.5 rounded border border-black/15 shrink-0"
                            style={{ backgroundColor: mat.colorHex }}
                          />
                          <span className="text-sm font-semibold text-slate-900 truncate">
                            {mat.name}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs italic text-slate-400">
                          Belum dipilih — klik untuk mengisi slot ini
                        </span>
                      )}
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSwapLayer(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Naikkan Lapisan ${idx + 1}`}
                        className="p-1.5 rounded-md text-slate-500 hover:bg-white hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwapLayer(idx, 1)}
                        disabled={idx === 4}
                        aria-label={`Turunkan Lapisan ${idx + 1}`}
                        className="p-1.5 rounded-md text-slate-500 hover:bg-white hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      {mat && (
                        <button
                          type="button"
                          onClick={() => handleClearSlot(idx)}
                          aria-label={`Hapus bahan di Lapisan ${idx + 1}`}
                          className="p-1.5 rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Material Picker Palette */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-700 mb-2.5">
                2. Pilih Bahan untuk{' '}
                <span className="text-sky-700">Lapisan {activeSlot + 1}</span>:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {FILTER_MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleAssignMaterial(mat.id)}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:border-sky-400 hover:bg-sky-50/40 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-3 w-3 rounded border border-black/15 shrink-0"
                        style={{ backgroundColor: mat.colorHex }}
                      />
                      <span className="text-xs font-semibold text-slate-800 truncate">
                        {mat.shortName}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-slate-500 shrink-0">
                      Rp{(mat.costRupiah / 1000).toFixed(1).replace('.', ',')}rb
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {errorPrompt && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
              >
                {errorPrompt}
              </p>
            )}
          </section>

          {/* Simulation Test Output & Diagnostic Feedback */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-slate-900">
              3. Hasil Uji Kualitas Air Saringan
            </h2>

            {!result ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Susun kelima lapisan di atas lalu tekan{' '}
                <strong className="text-slate-700">Uji Penyaringan Air</strong>{' '}
                untuk mengamati penurunan kekeruhan (NTU), penghilangan bau, kecepatan aliran, dan total biaya bahan.
              </p>
            ) : (
              <div className="mt-3 space-y-4">
                <div
                  className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                    result.passed
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-bold">{result.diagnosisTitle}</p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {result.diagnosisDetail}
                    </p>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="block text-[11px] text-slate-500">Kekeruhan Akhir</span>
                    <span className="mt-0.5 block font-mono-tabular text-sm font-bold text-slate-900">
                      {result.finalNTU} NTU
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="block text-[11px] text-slate-500">Status Bau</span>
                    <span className="mt-0.5 block text-sm font-bold text-slate-900">
                      {result.odorResult}
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="block text-[11px] text-slate-500">Kecepatan Aliran</span>
                    <span className="mt-0.5 block text-sm font-bold text-slate-900">
                      {result.flowRateLabel}
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="block text-[11px] text-slate-500">Biaya Purwarupa</span>
                    <span className="mt-0.5 block font-mono-tabular text-sm font-bold text-slate-900">
                      Rp {result.totalCost.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {result.passed && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={onNextModule}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      <span>Lanjut ke Bagian 4 (Evaluasi)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Bottom Navigation Strip */}
      <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-sky-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors cursor-pointer"
        >
          <span>Bagian 4: Kuis Evaluasi</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
