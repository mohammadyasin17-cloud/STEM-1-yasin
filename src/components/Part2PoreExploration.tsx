import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Play,
  Pause,
  Info,
} from 'lucide-react';
import { FILTER_MATERIALS, FilterMaterial, MaterialId } from '../data/stemData';

interface Part2Props {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

export function Part2PoreExploration({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Part2Props) {
  const [selectedId, setSelectedId] = useState<MaterialId>('kerikil');
  const [exploredIds, setExploredIds] = useState<Set<MaterialId>>(
    () => new Set(['kerikil'])
  );
  const [isFlowing, setIsFlowing] = useState(true);
  const [quizChoice, setQuizChoice] = useState<MaterialId | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const material =
    FILTER_MATERIALS.find((m) => m.id === selectedId) ?? FILTER_MATERIALS[0];
  const allExplored = exploredIds.size === FILTER_MATERIALS.length;

  const handleSelectMaterial = (id: MaterialId) => {
    setSelectedId(id);
    setExploredIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleVerifyUnderstanding = (answerId: MaterialId) => {
    setQuizChoice(answerId);
    if (answerId === 'arang-aktif') {
      setQuizFeedback({
        ok: true,
        text: 'Benar! Arang aktif memiliki jutaan mikropori yang menyerap molekul bau dan zat warna melalui proses adsorpsi.',
      });
      if (allExplored) {
        onComplete();
      }
    } else {
      setQuizFeedback({
        ok: false,
        text: 'Belum tepat. Bahan tersebut menyaring partikel padat secara mekanis, tetapi molekul bau terlarut hanya terserap efektif oleh mikropori Arang Aktif.',
      });
    }
  };

  const handleManualCompleteIfReady = () => {
    if (allExplored && quizChoice === 'arang-aktif') {
      onComplete();
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 2 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Teknologi &amp; Sains Material</span>
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Eksplorasi Penampang Pori 6 Bahan Filter Murah
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Klik setiap bahan untuk mengamati penampang pori mikroskopisnya dan melihat partikel mana yang tertahan, terserap, atau lolos.
          </p>
        </div>

        {isCompleted && (
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 shrink-0">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Bagian 2 Selesai</span>
          </div>
        )}
      </div>

      {/* 6 Material Selector Grid */}
      <section className="mt-6">
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-xs font-semibold text-slate-700">
            Pilih Bahan Filter untuk Diamati:
          </p>
          <p className="text-xs text-slate-500 font-mono-tabular">
            Diamati: {exploredIds.size}/6 bahan
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {FILTER_MATERIALS.map((mat) => {
            const isSelected = mat.id === selectedId;
            const isSeen = exploredIds.has(mat.id);
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => handleSelectMaterial(mat.id)}
                className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="h-3.5 w-3.5 rounded border border-black/15 shrink-0"
                    style={{ backgroundColor: mat.colorHex }}
                  />
                  {isSeen && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  )}
                </div>
                <div className="mt-2">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {mat.shortName}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono-tabular truncate">
                    Rp {mat.costRupiah.toLocaleString('id-ID')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Zone Stage: Left Cross-Section Canvas, Right Concept Deck */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone (7 cols): Interactive Cross-Section Pore Viewer */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-sky-700 shrink-0" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Penampang Pori: {material.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsFlowing((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isFlowing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Jeda Aliran Uji</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Alirkan Air Uji</span>
                  </>
                )}
              </button>
            </div>

            {/* Cross-Section SVG Simulation */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <svg
                viewBox="0 0 600 340"
                className="w-full h-auto block select-none"
                role="img"
                aria-label={`Simulasi penampang pori ${material.name}`}
              >
                {/* Top Water Zone (Raw Water Entering) */}
                <rect x="0" y="0" width="600" height="86" fill="#E0F2FE" />
                <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0369A1">
                  Air Sungai Masuk (Mengandung 4 Jenis Pengotor)
                </text>

                {/* Middle Material Cross-Section Band */}
                <rect x="0" y="86" width="600" height="164" fill="#F8FAFC" />
                <line x1="0" y1="86" x2="600" y2="86" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="0" y1="250" x2="600" y2="250" stroke="#CBD5E1" strokeWidth="1.5" />

                {/* Bottom Output Water Zone */}
                <rect
                  x="0"
                  y="250"
                  width="600"
                  height="90"
                  fill={material.adsorbsOdorColor ? '#ECFEFF' : '#EFF6FF'}
                />
                <text x="16" y="326" fontSize="11" fontWeight="700" fill="#0F172A">
                  Air Keluar dari Lapisan {material.shortName}
                </text>

                {/* Render Material-Specific Microstructure */}
                {material.id === 'kerikil' && (
                  <g>
                    {[
                      { cx: 65, cy: 132, r: 34 },
                      { cx: 155, cy: 128, r: 30 },
                      { cx: 245, cy: 136, r: 35 },
                      { cx: 342, cy: 130, r: 31 },
                      { cx: 438, cy: 135, r: 34 },
                      { cx: 534, cy: 130, r: 32 },
                      { cx: 108, cy: 202, r: 33 },
                      { cx: 202, cy: 206, r: 30 },
                      { cx: 298, cy: 200, r: 34 },
                      { cx: 394, cy: 204, r: 31 },
                      { cx: 492, cy: 202, r: 34 },
                    ].map((p, idx) => (
                      <circle
                        key={idx}
                        cx={p.cx}
                        cy={p.cy}
                        r={p.r}
                        fill={idx % 2 === 0 ? '#94A3B8' : '#64748B'}
                        stroke="#475569"
                        strokeWidth="1.5"
                      />
                    ))}
                  </g>
                )}

                {material.id === 'pasir-kasar' && (
                  <g>
                    {Array.from({ length: 48 }).map((_, idx) => {
                      const col = idx % 12;
                      const row = Math.floor(idx / 12);
                      const cx = 30 + col * 50 + (row % 2 === 0 ? 0 : 22);
                      const cy = 108 + row * 38;
                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r={15}
                          fill={idx % 2 === 0 ? '#D6B88D' : '#B69464'}
                          stroke="#8C6D46"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                )}

                {material.id === 'pasir-halus' && (
                  <g>
                    {Array.from({ length: 140 }).map((_, idx) => {
                      const col = idx % 20;
                      const row = Math.floor(idx / 20);
                      const cx = 18 + col * 29 + (row % 2 === 0 ? 0 : 12);
                      const cy = 98 + row * 22;
                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r={8.5}
                          fill={idx % 3 === 0 ? '#E8D5B5' : '#D4BA8E'}
                          stroke="#A68B5B"
                          strokeWidth="0.7"
                        />
                      );
                    })}
                  </g>
                )}

                {material.id === 'arang-aktif' && (
                  <g>
                    {[
                      { x: 24, y: 102, w: 120, h: 58 },
                      { x: 164, y: 104, w: 132, h: 56 },
                      { x: 316, y: 100, w: 125, h: 60 },
                      { x: 460, y: 104, w: 116, h: 56 },
                      { x: 64, y: 178, w: 134, h: 56 },
                      { x: 222, y: 178, w: 140, h: 56 },
                      { x: 386, y: 178, w: 136, h: 56 },
                    ].map((b, idx) => (
                      <g key={idx}>
                        <rect
                          x={b.x}
                          y={b.y}
                          width={b.w}
                          height={b.h}
                          rx="10"
                          fill="#1E293B"
                          stroke="#0F172A"
                          strokeWidth="1.5"
                        />
                        {/* Micropore dots inside activated carbon */}
                        <circle cx={b.x + 24} cy={b.y + 20} r="3" fill="#475569" />
                        <circle cx={b.x + 56} cy={b.y + 34} r="2.5" fill="#475569" />
                        <circle cx={b.x + 88} cy={b.y + 22} r="3" fill="#475569" />
                        <circle cx={b.x + 42} cy={b.y + 42} r="2" fill="#64748B" />
                      </g>
                    ))}
                  </g>
                )}

                {material.id === 'ijuk' && (
                  <g stroke="#3B2F27" strokeLinecap="round" fill="none">
                    {Array.from({ length: 18 }).map((_, idx) => {
                      const y1 = 96 + (idx % 6) * 26;
                      const y2 = 104 + ((idx + 2) % 6) * 24;
                      return (
                        <path
                          key={idx}
                          d={`M 10 ${y1} Q 180 ${y2 + 18}, 340 ${y1 - 8} T 590 ${y2}`}
                          strokeWidth={idx % 2 === 0 ? 4.5 : 3}
                          opacity="0.88"
                        />
                      );
                    })}
                  </g>
                )}

                {material.id === 'kapas' && (
                  <g>
                    <rect x="0" y="90" width="600" height="156" fill="#F8FAFC" />
                    <g stroke="#CBD5E1" strokeWidth="2.5" fill="none">
                      {Array.from({ length: 24 }).map((_, idx) => {
                        const y = 96 + idx * 6.4;
                        return (
                          <path
                            key={idx}
                            d={`M 0 ${y} C 150 ${y + 10}, 300 ${y - 10}, 600 ${y + 4}`}
                          />
                        );
                      })}
                    </g>
                    <text
                      x="300"
                      y="173"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill="#64748B"
                    >
                      Anyaman Serat Mikro Rapat
                    </text>
                  </g>
                )}

                {/* Animated Test Particles showing Trapped vs Passed */}
                {/* 1. Coarse Debris (Trapped at Top for ALL 6 materials) */}
                <g transform="translate(80, 0)">
                  <rect
                    x="-10"
                    y={isFlowing ? 72 : 42}
                    width="20"
                    height="10"
                    rx="3"
                    fill="#15803D"
                    style={{ transition: 'all 700ms ease-out' }}
                  />
                  <text x="0" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">
                    Serpihan (Tertahan)
                  </text>
                </g>

                {/* 2. Silt / Mud Particles */}
                <g transform="translate(225, 0)">
                  <circle
                    cx="0"
                    cy={
                      !isFlowing
                        ? 44
                        : material.trapsSilt
                          ? 112
                          : 285
                    }
                    r="6"
                    fill="#78350F"
                    style={{ transition: 'all 900ms ease-out' }}
                  />
                  <text
                    x="0"
                    y={!isFlowing ? 64 : material.trapsSilt ? 74 : 306}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={material.trapsSilt ? '#78350F' : '#B45309'}
                  >
                    Lumpur ({material.trapsSilt ? 'Tertahan' : 'Lolos'})
                  </text>
                </g>

                {/* 3. Fine Colloid Particles */}
                <g transform="translate(375, 0)">
                  <circle
                    cx="0"
                    cy={
                      !isFlowing
                        ? 44
                        : material.trapsFine
                          ? 122
                          : 285
                    }
                    r="3.8"
                    fill="#A16207"
                    style={{ transition: 'all 1050ms ease-out' }}
                  />
                  <text
                    x="0"
                    y={!isFlowing ? 64 : material.trapsFine ? 74 : 306}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={material.trapsFine ? '#854D0E' : '#B45309'}
                  >
                    Partikel Halus ({material.trapsFine ? 'Tertahan' : 'Lolos'})
                  </text>
                </g>

                {/* 4. Odor & Dissolved Color Molecules */}
                <g transform="translate(515, 0)">
                  <circle
                    cx="0"
                    cy={
                      !isFlowing
                        ? 44
                        : material.adsorbsOdorColor
                          ? 130
                          : 285
                    }
                    r="5"
                    fill="#7C3AED"
                    style={{ transition: 'all 1150ms ease-out' }}
                  />
                  <text
                    x="0"
                    y={!isFlowing ? 64 : material.adsorbsOdorColor ? 74 : 306}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={material.adsorbsOdorColor ? '#5B21B6' : '#6D28D9'}
                  >
                    Bau/Warna ({material.adsorbsOdorColor ? 'Teradsorpsi' : 'Lolos'})
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* 4-Column Quick Capability Summary Strip */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <span className="block text-[11px] text-slate-500">Sampah Kasar</span>
              <span className="font-semibold text-emerald-700">
                {material.trapsCoarse ? 'Tertahan' : 'Lolos'}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <span className="block text-[11px] text-slate-500">Lumpur Sedang</span>
              <span
                className={`font-semibold ${
                  material.trapsSilt ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {material.trapsSilt ? 'Tertahan' : 'Lolos'}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <span className="block text-[11px] text-slate-500">Partikel Halus</span>
              <span
                className={`font-semibold ${
                  material.trapsFine ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {material.trapsFine ? 'Tertahan' : 'Lolos'}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <span className="block text-[11px] text-slate-500">Bau &amp; Warna</span>
              <span
                className={`font-semibold ${
                  material.adsorbsOdorColor
                    ? 'text-emerald-700'
                    : 'text-amber-700'
                }`}
              >
                {material.adsorbsOdorColor ? 'Teradsorpsi' : 'Lolos'}
              </span>
            </div>
          </div>
        </section>

        {/* Right Zone (5 cols): Scientific Specifications & Check */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  {material.mechanism}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {material.name}
                </h2>
              </div>
              <span className="font-mono-tabular text-sm font-bold text-slate-900 shrink-0">
                Rp {material.costRupiah.toLocaleString('id-ID')}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Ukuran Pori</p>
                <p className="mt-0.5 font-mono-tabular font-bold text-slate-900">
                  {material.poreSizeLabel}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Kategori Pori</p>
                <p className="mt-0.5 font-bold text-slate-900">
                  {material.poreCategory}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700">
              <p>{material.detailDesc}</p>
              <p>
                <strong className="text-slate-900">Target Penyaringan: </strong>
                {material.trapTarget}
              </p>
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
                <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Catatan Perancangan: </strong>
                  {material.cautionNote}
                </p>
              </div>
            </div>
          </section>

          {/* Mini Check to Complete Part 2 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-slate-900">
              Uji Pemahaman Bahan Filter
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Setelah mengamati keenam bahan (saat ini{' '}
              <strong className="font-mono-tabular">{exploredIds.size}/6</strong>),
              pilih jawaban tepat untuk menyelesaikan Bagian 2:
            </p>
            <p className="mt-2.5 text-xs font-semibold text-slate-800">
              Bahan murah manakah yang mampu menghilangkan bau menyengat dan warna terlarut melalui proses adsorpsi mikropori?
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {FILTER_MATERIALS.map((mat) => {
                const picked = quizChoice === mat.id;
                const isRight = mat.id === 'arang-aktif';
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleVerifyUnderstanding(mat.id)}
                    className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                      picked
                        ? isRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-red-400 bg-red-50 text-red-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {mat.shortName}
                  </button>
                );
              })}
            </div>

            {quizFeedback && (
              <p
                className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                  quizFeedback.ok
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {quizFeedback.text}
              </p>
            )}

            {quizChoice === 'arang-aktif' && !allExplored && (
              <p className="mt-2 text-xs text-amber-800">
                Jawabanmu benar! Klik semua 6 kartu bahan di atas (tersisa{' '}
                {6 - exploredIds.size} lagi) untuk menandai Bagian 2 sebagai selesai.
              </p>
            )}

            {allExplored && quizChoice === 'arang-aktif' && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                {!isCompleted && (
                  <button
                    type="button"
                    onClick={handleManualCompleteIfReady}
                    className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
                  >
                    Tandai Bagian 2 Selesai
                  </button>
                )}
                <button
                  type="button"
                  onClick={onNextModule}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  <span>Lanjut ke Bagian 3</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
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
          <span>Bagian 3: Laboratorium Filter</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
