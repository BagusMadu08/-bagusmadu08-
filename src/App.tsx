import { useEffect, useState } from 'react';
import HomePage from './components/HomePage';
import Navbar from './components/Navbar';
import Part1Mystery from './components/Part1Mystery';
import Part2Layers from './components/Part2Layers';
import Part3Designer from './components/Part3Designer';
import Part4Quiz from './components/Part4Quiz';
import { MissionPartId, SectionId } from './data/stemData';

const STORAGE_KEY = 'misi_air_jernih_progress_v1';

const INITIAL_PROGRESS: Record<MissionPartId, boolean> = {
  misteri: false,
  lapisan: false,
  rancang: false,
  kuis: false,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [completedParts, setCompletedParts] = useState<
    Record<MissionPartId, boolean>
  >(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage access errors
    }
    return INITIAL_PROGRESS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedParts));
    } catch {
      // Ignore storage access errors
    }
  }, [completedParts]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markPartCompleted = (partId: MissionPartId) => {
    setCompletedParts((prev) => {
      if (prev[partId]) return prev;
      return { ...prev, [partId]: true };
    });
  };

  const handleResetProgress = () => {
    setCompletedParts(INITIAL_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeSection}
        completedParts={completedParts}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {activeSection === 'home' && (
          <HomePage
            completedParts={completedParts}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'misteri' && (
          <Part1Mystery
            isCompleted={completedParts.misteri}
            onComplete={() => markPartCompleted('misteri')}
            onBackHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('lapisan')}
          />
        )}

        {activeSection === 'lapisan' && (
          <Part2Layers
            isCompleted={completedParts.lapisan}
            onComplete={() => markPartCompleted('lapisan')}
            onBackHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('rancang')}
          />
        )}

        {activeSection === 'rancang' && (
          <Part3Designer
            isCompleted={completedParts.rancang}
            onComplete={() => markPartCompleted('rancang')}
            onBackHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('kuis')}
          />
        )}

        {activeSection === 'kuis' && (
          <Part4Quiz
            isCompleted={completedParts.kuis}
            onComplete={() => markPartCompleted('kuis')}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>Misi Air Jernih Bagus · MPI STEM IPA SMP Kelas VII · Topik Pencemaran Air</p>
          <p>Catatan: Air hasil filter sederhana ditujukan untuk air bersih non-minum.</p>
        </div>
      </footer>
    </div>
  );
}
