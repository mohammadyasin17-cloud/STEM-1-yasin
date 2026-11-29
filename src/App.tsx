/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ModuleId } from './data/stemData';
import { TopBar } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { Part1RiverInvestigation } from './components/Part1RiverInvestigation';
import { Part2PoreExploration } from './components/Part2PoreExploration';
import { Part3FilterLab } from './components/Part3FilterLab';
import { Part4Quiz } from './components/Part4Quiz';

const STORAGE_KEY = 'misi-air-jernih-progress-v1';

const DEFAULT_PROGRESS: Record<ModuleId, boolean> = {
  1: false,
  2: false,
  3: false,
  4: false,
};

export default function App() {
  const [activeView, setActiveView] = useState<'home' | ModuleId>('home');
  const [completedModules, setCompletedModules] = useState<
    Record<ModuleId, boolean>
  >(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<ModuleId, boolean>>;
        return {
          1: Boolean(parsed[1]),
          2: Boolean(parsed[2]),
          3: Boolean(parsed[3]),
          4: Boolean(parsed[4]),
        };
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedModules)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [completedModules]);

  const navigateTo = (view: 'home' | ModuleId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markComplete = (id: ModuleId) => {
    setCompletedModules((prev) => {
      if (prev[id]) return prev;
      return { ...prev, [id]: true };
    });
  };

  const handleResetProgress = () => {
    setCompletedModules(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFC] text-slate-900">
      <TopBar
        activeView={activeView}
        completedModules={completedModules}
        onNavigateHome={() => navigateTo('home')}
        onSelectModule={(id) => navigateTo(id)}
      />

      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            completedModules={completedModules}
            onSelectModule={(id) => navigateTo(id)}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeView === 1 && (
          <Part1RiverInvestigation
            isCompleted={completedModules[1]}
            onComplete={() => markComplete(1)}
            onBackHome={() => navigateTo('home')}
            onNextModule={() => navigateTo(2)}
          />
        )}

        {activeView === 2 && (
          <Part2PoreExploration
            isCompleted={completedModules[2]}
            onComplete={() => markComplete(2)}
            onBackHome={() => navigateTo('home')}
            onNextModule={() => navigateTo(3)}
          />
        )}

        {activeView === 3 && (
          <Part3FilterLab
            isCompleted={completedModules[3]}
            onComplete={() => markComplete(3)}
            onBackHome={() => navigateTo('home')}
            onNextModule={() => navigateTo(4)}
          />
        )}

        {activeView === 4 && (
          <Part4Quiz
            isCompleted={completedModules[4]}
            onComplete={() => markComplete(4)}
            onBackHome={() => navigateTo('home')}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white py-5 mt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Misi Air Jernih · Media Pembelajaran Interaktif STEM IPA SMP Kelas VII</span>
          <span>Pencemaran Air &amp; Rekayasa Filter Sederhana</span>
        </div>
      </footer>
    </div>
  );
}
