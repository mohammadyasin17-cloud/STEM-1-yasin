import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { MODULES, ModuleId } from '../data/stemData';

interface TopBarProps {
  activeView: 'home' | ModuleId;
  completedModules: Record<ModuleId, boolean>;
  onNavigateHome: () => void;
  onSelectModule: (id: ModuleId) => void;
}

export function TopBar({
  activeView,
  completedModules,
  onNavigateHome,
  onSelectModule,
}: TopBarProps) {
  const nextIncompleteId =
    MODULES.find((m) => !completedModules[m.id])?.id ?? (1 as ModuleId);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          Misi Air Jernih
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Navigasi Bagian Pembelajaran"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {MODULES.map((mod) => {
            const isActive = activeView === mod.id;
            const isDone = completedModules[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-sky-700 font-semibold'
                    : 'border-transparent hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span>{mod.shortTitle}</span>
                {isDone && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {activeView === 'home' ? (
            <button
              type="button"
              onClick={() => onSelectModule(nextIncompleteId)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              {Object.values(completedModules).some(Boolean)
                ? `Lanjut Bagian ${nextIncompleteId}`
                : 'Mulai Bagian 1'}
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200/80 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
