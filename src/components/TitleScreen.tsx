import { Play } from 'lucide-react';

interface TitleScreenProps {
  onStartGame: () => void;
}

export function TitleScreen({ onStartGame }: TitleScreenProps) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 pointer-events-none">
      {/* Top / Upper-Center Title Emblem matching Storyboard Panel 1 */}
      <div className="mx-auto mt-2 sm:mt-4 flex max-w-2xl flex-col items-center text-center">
        {/* Crossed Checkered Racing Flags + Arcade Title */}
        <div className="relative flex flex-col items-center">
          {/* Decorative Left & Right Checkered Flag Pennants */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-14 top-1 hidden h-16 w-24 -rotate-12 rounded-md border-2 border-slate-900 shadow-lg sm:block checkered-pattern opacity-95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 top-1 hidden h-16 w-24 rotate-12 rounded-md border-2 border-slate-900 shadow-lg sm:block checkered-pattern opacity-95"
          />

          <h1 className="relative z-10 font-racing text-4xl font-extrabold italic tracking-tight sm:text-6xl leading-none">
            <span className="block arcade-title-gold">Mobil Sport</span>
            <span className="mt-1 block arcade-title-white">Dikejar Polisi</span>
          </h1>

          {/* Red Racing Swoosh Accent */}
          <div
            aria-hidden="true"
            className="mt-2 h-2 w-64 sm:w-80 rounded-full bg-gradient-to-r from-red-600 via-amber-400 to-sky-500 shadow-md"
          />

          {/* Tilted Yellow Subtitle Banner */}
          <div className="mt-2 -rotate-1 rounded-lg border-2 border-amber-900 bg-gradient-to-b from-yellow-300 to-amber-400 px-5 py-1.5 shadow-lg">
            <p className="font-display text-sm font-extrabold text-slate-950 sm:text-base">
              Hindari Kejaran Polisi, Jawab Pertanyaan!
            </p>
          </div>
        </div>
      </div>

      {/* Center spacer so 3D Sports Car (left) and 3D Police Car (right) shine cleanly */}
      <div className="flex-1" />

      {/* Bottom Primary Action Button matching Storyboard Panel 1 */}
      <div className="mx-auto mb-4 flex flex-col items-center gap-3 pointer-events-auto">
        <button
          type="button"
          onClick={onStartGame}
          className="group relative flex items-center gap-3 rounded-2xl border-4 border-emerald-200 bg-gradient-to-b from-emerald-400 via-green-500 to-emerald-700 px-9 py-4 font-display text-xl font-extrabold text-white shadow-[0_8px_0_#14532d,0_14px_28px_rgba(0,0,0,0.55)] transition-transform duration-150 hover:scale-[1.03] active:translate-y-1 active:shadow-[0_4px_0_#14532d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 cursor-pointer whitespace-nowrap"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-inner transition-transform group-hover:scale-105">
            <Play className="h-5 w-5 fill-current ml-0.5" />
          </span>
          <span className="arcade-text-shadow tracking-wide">Mulai Game</span>
        </button>

        <p className="rounded-lg bg-slate-950/75 px-4 py-1.5 text-xs font-medium text-sky-100 border border-white/15">
          Kuasai Struktur &amp; Kebahasaan Teks Prosedur dalam Balapan 3D
        </p>
      </div>
    </div>
  );
}
