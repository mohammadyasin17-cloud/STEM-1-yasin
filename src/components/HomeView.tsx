import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Microscope,
  Layers,
  FlaskConical,
  ClipboardCheck,
  RotateCcw,
} from 'lucide-react';
import { MODULES, ModuleId } from '../data/stemData';

interface HomeViewProps {
  completedModules: Record<ModuleId, boolean>;
  onSelectModule: (id: ModuleId) => void;
  onResetProgress: () => void;
}

const MODULE_ICONS: Record<ModuleId, typeof Microscope> = {
  1: Microscope,
  2: Layers,
  3: FlaskConical,
  4: ClipboardCheck,
};

export function HomeView({
  completedModules,
  onSelectModule,
  onResetProgress,
}: HomeViewProps) {
  const [imgError, setImgError] = useState(false);

  const completedCount = MODULES.filter((m) => completedModules[m.id]).length;
  const allDone = completedCount === MODULES.length;
  const nextModule = MODULES.find((m) => !completedModules[m.id]) ?? MODULES[0];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Hero Section: Rumusan Masalah Utama */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Media Pembelajaran Interaktif STEM</span>
              <span aria-hidden="true">·</span>
              <span>Pencemaran &amp; Penjernihan Air</span>
            </div>

            <h1
              className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2rem] font-bold leading-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              “Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?”
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 max-w-xl">
              Selamat datang di laboratorium virtual <strong>Misi Air Jernih</strong>. Ikuti empat bagian beruntun mulai dari menyelidiki sumber pencemaran sungai, memeriksa ukuran pori enam bahan penyaring murah, merakit purwarupa filter botol lima lapisan, hingga mengevaluasi pemahamanmu.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectModule(nextModule.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>
                  {allDone
                    ? 'Tinjau Ulang Bagian 1'
                    : completedCount > 0
                      ? `Lanjutkan ke Bagian ${nextModule.id}`
                      : 'Mulai Investigasi (Bagian 1)'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Ulangi Progres</span>
                </button>
              )}
            </div>

            <div className="text-sm text-slate-600 font-mono-tabular">
              Progres:{' '}
              <strong className="text-slate-900">
                {completedCount}/{MODULES.length}
              </strong>{' '}
              bagian selesai
            </div>
          </div>
        </div>

        {/* Visual Anchor */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 min-h-[260px] lg:min-h-full">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_misi_air_jernih_1795918891161.jpg"
              alt="Ilustrasi halaman sekolah SMP di samping sungai dan percobaan filter air botol lima lapisan di meja kayu"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-8 text-center">
              <Droplets className="h-12 w-12 text-sky-600 mb-3" />
              <p className="font-display text-lg font-semibold text-slate-800">
                Misi Air Jernih — Laboratorium STEM Sekolah
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Investigasi sungai belakang sekolah &amp; rekayasa filter botol 5 lapisan
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Completion Celebration Strip when all 4 parts are finished */}
      {allDone && (
        <section
          aria-live="polite"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/80 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex items-start sm:items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-950">
                Misi Air Jernih Tuntas — Seluruh 4 Bagian Selesai
              </p>
              <p className="text-xs sm:text-sm text-emerald-800">
                Kamu telah menyelidiki pencemaran sungai, mempelajari 6 bahan filter murah, merakit filter 5 lapisan yang jernih, dan menyelesaikan evaluasi.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 4 Menu Bagian Beruntun */}
      <section className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Alur Pembelajaran Beruntun (4 Bagian)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Kerjakan tiap bagian secara berurutan. Penanda centang hijau muncul otomatis setelah bagian diselesaikan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MODULES.map((mod, index) => {
            const Icon = MODULE_ICONS[mod.id];
            const isCompleted = completedModules[mod.id];
            const prevCompleted =
              index === 0 ? true : completedModules[MODULES[index - 1].id];

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`group text-left rounded-2xl border p-6 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 flex flex-col justify-between ${
                  isCompleted
                    ? 'border-emerald-200 bg-white hover:border-emerald-300 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-sky-300 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${
                          isCompleted
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-sky-200 bg-sky-50 text-sky-700'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">
                            {mod.shortTitle}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.stemFocus}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">
                            ±{mod.estimatedMinutes} menit
                          </span>
                        </div>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                          {mod.title}
                        </h3>
                      </div>
                    </div>

                    {/* Automatic green checkmark indicator when finished */}
                    {isCompleted ? (
                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0"
                        aria-label={`${mod.shortTitle} selesai`}
                      >
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span>Selesai</span>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-slate-400 shrink-0">
                        {prevCompleted ? 'Siap dibuka' : 'Opsional'}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <span
                    className={
                      isCompleted ? 'text-emerald-700' : 'text-sky-700'
                    }
                  >
                    {isCompleted ? 'Buka Kembali Bagian Ini' : `Masuk ke ${mod.shortTitle}`}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                      isCompleted ? 'text-emerald-700' : 'text-sky-700'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
