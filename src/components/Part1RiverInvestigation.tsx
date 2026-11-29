import { useState, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Microscope,
  AlertTriangle,
  Search,
} from 'lucide-react';
import { RIVER_STATIONS, RiverStation } from '../data/stemData';

interface Part1Props {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

type Magnification = '1x' | '100x' | '400x';

export function Part1RiverInvestigation({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Part1Props) {
  const [selectedStationId, setSelectedStationId] =
    useState<RiverStation['id']>('A');
  const [inspectedIds, setInspectedIds] = useState<Set<RiverStation['id']>>(
    () => new Set(['A'])
  );
  const [magnification, setMagnification] = useState<Magnification>('100x');
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 });

  // Diagnostic checklist state for Titik D synthesis
  const [checks, setChecks] = useState({
    fisik: false,
    kimia: false,
    biologi: false,
  });
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const station =
    RIVER_STATIONS.find((s) => s.id === selectedStationId) ?? RIVER_STATIONS[0];
  const allStationsInspected = inspectedIds.size === RIVER_STATIONS.length;

  const handleSelectStation = (id: RiverStation['id']) => {
    setSelectedStationId(id);
    setInspectedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleMicroscopeMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(15, Math.min(85, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(15, Math.min(85, ((e.clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y });
  };

  const handleSubmitDiagnosis = () => {
    if (!allStationsInspected) {
      setFeedbackMsg(
        'Periksa keempat titik sungai (Titik A, B, C, dan D) di peta terlebih dahulu agar datamu lengkap.'
      );
      return;
    }
    if (!checks.fisik || !checks.kimia || !checks.biologi) {
      setFeedbackMsg(
        'Ketiga jenis pencemar (fisik, kimia, dan biologi) ditemukan di Titik D. Centang ketiganya setelah mengamati melalui lensa mikroskop.'
      );
      return;
    }
    setFeedbackMsg(null);
    onComplete();
  };

  const statusTextStyle = (status: RiverStation['status']) => {
    if (status === 'Baik') return 'text-emerald-700';
    if (status === 'Waspada') return 'text-amber-700';
    return 'text-red-700';
  };

  // Generate deterministic specimen positions for the microscope slide
  const sedimentCount =
    station.microscopeFindings.sedimentDensity === 'Tinggi'
      ? 26
      : station.microscopeFindings.sedimentDensity === 'Sedang'
        ? 14
        : 5;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 1 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Sains &amp; Observasi Lapangan</span>
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Investigasi Peta Sungai &amp; Lensa Mikroskop
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Klik keempat titik pengambilan sampel di sungai belakang sekolah, lalu geser pembesaran lensa mikroskop untuk mengidentifikasi penyebab air keruh dan berbau.
          </p>
        </div>

        {isCompleted && (
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 shrink-0">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Bagian 1 Selesai</span>
          </div>
        )}
      </div>

      {/* Two-Zone Interactive Stage */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone (7 cols): Interactive River Map + Interactive Microscope */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Interactive River Map Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Peta Aliran Sungai Belakang Sekolah
              </h2>
              <span className="text-xs text-slate-500 font-mono-tabular">
                Titik diperiksa: {inspectedIds.size}/4
              </span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#EEF6F0]">
              <svg
                viewBox="0 0 680 260"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Peta interaktif aliran sungai belakang sekolah dengan empat titik sampel A, B, C, dan D"
              >
                <defs>
                  <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="40%" stopColor="#64748B" />
                    <stop offset="72%" stopColor="#927552" />
                    <stop offset="100%" stopColor="#6F563A" />
                  </linearGradient>
                </defs>

                {/* School Grounds & Landmarks */}
                <rect x="0" y="0" width="680" height="260" fill="#EDF6EE" />
                {/* Garden area */}
                <rect
                  x="22"
                  y="18"
                  width="120"
                  height="52"
                  rx="8"
                  fill="#DCFCE7"
                  stroke="#BBF7D0"
                />
                <text x="82" y="48" textAnchor="middle" fontSize="11" fontWeight="600" fill="#166534">
                  Kebun Sekolah
                </text>

                {/* School Building + Canteen */}
                <rect
                  x="195"
                  y="18"
                  width="165"
                  height="54"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                />
                <text x="277" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
                  Gedung &amp; Kantin SMP
                </text>
                <text x="277" y="57" textAnchor="middle" fontSize="10" fill="#64748B">
                  Saluran Wastafel &amp; Cuci
                </text>

                {/* Sports Field */}
                <rect
                  x="395"
                  y="18"
                  width="140"
                  height="54"
                  rx="8"
                  fill="#FEF9C3"
                  stroke="#FDE68A"
                />
                <text x="465" y="43" textAnchor="middle" fontSize="11" fontWeight="600" fill="#854D0E">
                  Lapangan Tanah
                </text>
                <text x="465" y="57" textAnchor="middle" fontSize="10" fill="#A16207">
                  Drainase Air Hujan
                </text>

                {/* Tributary drains */}
                <path
                  d="M 278 72 L 278 145"
                  stroke="#94A3B8"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 435 72 L 435 110"
                  stroke="#A1805B"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Main Winding River */}
                <path
                  d="M 15 110 C 120 75, 195 170, 290 164 C 375 158, 395 100, 470 120 C 540 138, 560 206, 665 198"
                  fill="none"
                  stroke="url(#riverGrad)"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                {/* Animated Flow Lines */}
                <path
                  d="M 25 110 C 120 75, 195 170, 290 164 C 375 158, 395 100, 470 120 C 540 138, 560 206, 655 198"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="2.5"
                  className="animate-water-flow"
                />

                {/* Flow direction labels */}
                <text x="38" y="152" fontSize="10" fontWeight="600" fill="#0369A1">
                  Hulu →
                </text>
                <text x="612" y="234" fontSize="10" fontWeight="600" fill="#78350F">
                  → Hilir
                </text>

                {/* Interactive Station Nodes */}
                {RIVER_STATIONS.map((st) => {
                  const active = st.id === selectedStationId;
                  const seen = inspectedIds.has(st.id);
                  const ringColor =
                    st.status === 'Baik'
                      ? '#059669'
                      : st.status === 'Waspada'
                        ? '#D97706'
                        : '#DC2626';

                  return (
                    <g
                      key={st.id}
                      onClick={() => handleSelectStation(st.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Pilih ${st.code}: ${st.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectStation(st.id);
                        }
                      }}
                    >
                      {active && (
                        <circle
                          cx={st.mapX}
                          cy={st.mapY}
                          r="23"
                          fill="rgba(2, 132, 199, 0.18)"
                          stroke="#0284C7"
                          strokeWidth="2"
                        />
                      )}
                      <circle
                        cx={st.mapX}
                        cy={st.mapY}
                        r="16"
                        fill={active ? '#0F172A' : '#FFFFFF'}
                        stroke={ringColor}
                        strokeWidth="3"
                      />
                      <text
                        x={st.mapX}
                        y={st.mapY + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="700"
                        fill={active ? '#FFFFFF' : '#0F172A'}
                      >
                        {st.id}
                      </text>
                      {/* Small label below/above node */}
                      <rect
                        x={st.mapX - 36}
                        y={st.mapY + 21}
                        width="72"
                        height="18"
                        rx="4"
                        fill="rgba(255,255,255,0.92)"
                        stroke={seen ? '#10B981' : '#CBD5E1'}
                      />
                      <text
                        x={st.mapX}
                        y={st.mapY + 33}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#0F172A"
                      >
                        {st.code} {seen ? '✓' : ''}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Station Quick Selector Tabs */}
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {RIVER_STATIONS.map((st) => {
                const isSelected = st.id === selectedStationId;
                const isSeen = inspectedIds.has(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectStation(st.id)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{st.code}</span>
                    {isSeen && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 ml-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Interactive Microscope Lens Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Microscope className="h-5 w-5 text-sky-700 shrink-0" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Lensa Mikroskop Sampel Air ({station.code})
                </h2>
              </div>

              {/* Magnification Segmented Control */}
              <div
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                role="group"
                aria-label="Pembesaran lensa mikroskop"
              >
                {(['1x', '100x', '400x'] as Magnification[]).map((mag) => (
                  <button
                    key={mag}
                    type="button"
                    onClick={() => setMagnification(mag)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      magnification === mag
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mag === '1x' ? '1x (Gelas)' : `Lensa ${mag}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Circular Microscope Viewport */}
              <div className="sm:col-span-6 flex flex-col items-center">
                <div
                  onMouseMove={handleMicroscopeMove}
                  className="relative h-60 w-60 rounded-full border-4 border-slate-800 shadow-inner overflow-hidden cursor-crosshair select-none"
                  style={{
                    backgroundColor:
                      magnification === '1x'
                        ? station.waterHex
                        : station.id === 'A'
                          ? '#E0F2FE'
                          : station.id === 'B'
                            ? '#CBD5E1'
                            : station.id === 'C'
                              ? '#D6C3A5'
                              : '#BFA98A',
                  }}
                >
                  {/* Optical crosshair */}
                  <div className="pointer-events-none absolute inset-0 border border-white/25 rounded-full" />
                  <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px bg-slate-900/10" />
                  <div className="pointer-events-none absolute top-1/2 left-0 right-0 h-px bg-slate-900/10" />

                  {magnification === '1x' ? (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-black/15 text-white">
                      <Eye className="h-7 w-7 mb-2 opacity-90" />
                      <p className="text-xs font-semibold">
                        Pengamatan Mata Telanjang
                      </p>
                      <p className="mt-1 text-[11px] opacity-90">
                        {station.colorDesc}. Pilih Lensa 100x atau 400x untuk melihat partikel mikroskopis.
                      </p>
                    </div>
                  ) : (
                    <svg
                      viewBox="0 0 240 240"
                      className="h-full w-full"
                      style={{
                        transform:
                          magnification === '400x'
                            ? `scale(1.45) translate(${(50 - lensPos.x) * 0.35}px, ${(50 - lensPos.y) * 0.35}px)`
                            : 'scale(1)',
                        transition: 'transform 120ms ease-out',
                      }}
                    >
                      {/* Suspended Sediment / Silt Particles */}
                      {Array.from({ length: sedimentCount }).map((_, idx) => {
                        const cx = ((idx * 53 + 29) % 200) + 20;
                        const cy = ((idx * 79 + 41) % 200) + 20;
                        const r = (idx % 3) + (magnification === '400x' ? 2.8 : 2);
                        return (
                          <circle
                            key={`sed-${idx}`}
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={idx % 2 === 0 ? '#78350F' : '#57534E'}
                            opacity={0.75}
                          />
                        );
                      })}

                      {/* Organic Fibers */}
                      {station.microscopeFindings.organicDebris && (
                        <g stroke="#3F6212" strokeWidth="2" fill="none" opacity="0.8">
                          <path d="M 45 75 Q 70 60 88 85" />
                          <path d="M 145 140 Q 170 158 190 132" />
                          <path d="M 85 165 Q 105 182 128 164" />
                        </g>
                      )}

                      {/* Soap / Oil Micelles */}
                      {station.microscopeFindings.soapOilFilm && (
                        <g opacity="0.72">
                          <circle cx="74" cy="118" r="11" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
                          <circle cx="158" cy="78" r="14" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
                          <circle cx="132" cy="182" r="9" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
                        </g>
                      )}

                      {/* Algae filaments */}
                      {Array.from({
                        length: station.microscopeFindings.algaeCount,
                      }).map((_, idx) => {
                        const x = ((idx * 67 + 35) % 180) + 30;
                        const y = ((idx * 47 + 60) % 180) + 30;
                        return (
                          <ellipse
                            key={`alg-${idx}`}
                            cx={x}
                            cy={y}
                            rx="7"
                            ry="3"
                            fill="#16A34A"
                            transform={`rotate(${idx * 35} ${x} ${y})`}
                            opacity="0.85"
                          />
                        );
                      })}

                      {/* Microbes (Paramecium & Bacteria) */}
                      {Array.from({
                        length: station.microscopeFindings.microbeCount,
                      }).map((_, idx) => {
                        const x = ((idx * 43 + 48) % 175) + 32;
                        const y = ((idx * 71 + 33) % 175) + 32;
                        const isParamecium = idx % 3 === 0;
                        return (
                          <g key={`mic-${idx}`} className="animate-microbe">
                            {isParamecium ? (
                              <ellipse
                                cx={x}
                                cy={y}
                                rx={magnification === '400x' ? 9 : 6}
                                ry={magnification === '400x' ? 4.5 : 3}
                                fill="#0284C7"
                                stroke="#0F172A"
                                strokeWidth="0.9"
                              />
                            ) : (
                              <circle
                                cx={x}
                                cy={y}
                                r={magnification === '400x' ? 3.2 : 2}
                                fill="#DC2626"
                              />
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  )}

                  {/* Optical Lens Ring Highlight */}
                  <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/20" />
                </div>
                <p className="mt-2 text-[11px] text-slate-500 text-center">
                  {magnification === '400x'
                    ? 'Arahkan kursor di dalam lingkaran untuk menggeser fokus lensa.'
                    : 'Gunakan Lensa 100x atau 400x untuk memperbesar partikel & mikroba.'}
                </p>
              </div>

              {/* Microscope Legend & Findings */}
              <div className="sm:col-span-6 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold text-slate-800">
                    Temuan Lensa Mikroskop:
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {station.microscopeFindings.summary}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700">
                  <p className="font-semibold text-slate-800">Penanda Visual Preparat:</p>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#78350F] inline-block shrink-0" />
                    <span>Butiran cokelat: endapan lumpur &amp; lempung</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white border border-slate-500 inline-block shrink-0" />
                    <span>Gelembung bening: emulsi minyak &amp; sabun</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-600 inline-block shrink-0" />
                    <span>Hijau lonjong: alga / fitoplankton</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-600 inline-block shrink-0" />
                    <span>Biru &amp; merah bergerak: Paramecium &amp; bakteri</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Zone (5 cols): Station Telemetry & Investigation Journal */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Station Water Parameters */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  {station.code}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {station.name}
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${statusTextStyle(
                  station.status
                )}`}
              >
                {station.status !== 'Baik' && (
                  <AlertTriangle className="h-3.5 w-3.5" />
                )}
                <span>{station.status}</span>
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">{station.locationDesc}</p>

            {/* Tabular Metrics Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Kekeruhan (NTU)</p>
                <p className="mt-0.5 font-mono-tabular text-lg font-bold text-slate-900">
                  {station.turbidityNTU} NTU
                </p>
                <p className="text-[11px] text-slate-500">Batas bersih: &lt; 5 NTU</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Oksigen Terlarut (DO)</p>
                <p className="mt-0.5 font-mono-tabular text-lg font-bold text-slate-900">
                  {station.dissolvedOxygen.toFixed(1)} mg/L
                </p>
                <p className="text-[11px] text-slate-500">Sehat ikan: &ge; 5,0 mg/L</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Derajat Keasaman (pH)</p>
                <p className="mt-0.5 font-mono-tabular text-lg font-bold text-slate-900">
                  {station.ph.toFixed(1)}
                </p>
                <p className="text-[11px] text-slate-500">Netral: 6,5 – 7,5</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Kepadatan Mikroba</p>
                <p className="mt-0.5 font-mono-tabular text-lg font-bold text-slate-900">
                  {station.microscopeFindings.microbeCount} koloni
                </p>
                <p className="text-[11px] text-slate-500">Per bidang pandang</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-slate-700 border-t border-slate-100 pt-3">
              <p>
                <span className="font-semibold text-slate-900">Bau Sampel: </span>
                {station.odor}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Sumber Pencemar: </span>
                {station.pollutantSource}
              </p>
            </div>
          </section>

          {/* Investigation Synthesis Checklist to Complete Part 1 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-sky-700 shrink-0" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Kesimpulan Investigasi Sampel Hilir (Titik D)
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Setelah memeriksa seluruh 4 titik (saat ini{' '}
              <strong className="font-mono-tabular">{inspectedIds.size}/4</strong>),
              centang ketiga kelompok pencemar yang terdeteksi di Titik D untuk menyelesaikan Bagian 1:
            </p>

            <div className="mt-3 space-y-2.5">
              <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  checked={checks.fisik}
                  onChange={(e) =>
                    setChecks((prev) => ({ ...prev, fisik: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                />
                <span className="text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Pencemar Fisik:</strong> Kekeruhan tinggi (96 NTU) akibat endapan lumpur dan serpihan padat.
                </span>
              </label>

              <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  checked={checks.kimia}
                  onChange={(e) =>
                    setChecks((prev) => ({ ...prev, kimia: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                />
                <span className="text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Pencemar Kimia:</strong> Sisa sabun/deterjen dan minyak kantin yang memicu bau menyengat dan pH basa (8,1).
                </span>
              </label>

              <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  checked={checks.biologi}
                  onChange={(e) =>
                    setChecks((prev) => ({ ...prev, biologi: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                />
                <span className="text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Pencemar Biologi:</strong> Koloni bakteri pengurai, alga, dan <em>Paramecium</em> yang menurunkan oksigen terlarut.
                </span>
              </label>
            </div>

            {feedbackMsg && (
              <p
                role="alert"
                className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900"
              >
                {feedbackMsg}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSubmitDiagnosis}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isCompleted ? 'Simpan Ulang Kesimpulan' : 'Simpan Kesimpulan & Selesaikan'}
              </button>

              {isCompleted && (
                <button
                  type="button"
                  onClick={onNextModule}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Lanjut ke Bagian 2</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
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
          <span>Bagian 2: Eksplorasi Bahan</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
