import { Check } from 'lucide-react';
import { MISSION_SECTIONS, MissionPartId, SectionId } from '../data/stemData';

interface NavbarProps {
  activeSection: SectionId;
  completedParts: Record<MissionPartId, boolean>;
  onNavigate: (section: SectionId) => void;
}

export default function Navbar({
  activeSection,
  completedParts,
  onNavigate,
}: NavbarProps) {
  const nextIncomplete = MISSION_SECTIONS.find((s) => !completedParts[s.id]);
  const primaryActionTarget: SectionId =
    activeSection === 'home'
      ? nextIncomplete
        ? nextIncomplete.id
        : 'misteri'
      : 'home';
  const primaryActionLabel =
    activeSection === 'home'
      ? nextIncomplete
        ? 'Lanjutkan Misi'
        : 'Ulangi Misi'
      : 'Kembali ke Beranda';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-md"
        >
          Misi Air Jernih Bagus
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi bagian pembelajaran"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              activeSection === 'home'
                ? 'border-sky-600 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Beranda
          </button>

          {MISSION_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            const isDone = completedParts[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>{sec.shortNav}</span>
                {isDone && (
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    strokeWidth={2.5}
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(primaryActionTarget)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            {primaryActionLabel}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Navigasi seluler"
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`whitespace-nowrap shrink-0 py-0.5 ${
            activeSection === 'home' ? 'text-sky-700 font-semibold' : ''
          }`}
        >
          Beranda
        </button>
        {MISSION_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => onNavigate(sec.id)}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-0.5 ${
              activeSection === sec.id ? 'text-sky-700 font-semibold' : ''
            }`}
          >
            <span>{sec.shortNav}</span>
            {completedParts[sec.id] && (
              <Check className="h-3 w-3 text-emerald-600 shrink-0" strokeWidth={2.5} />
            )}
          </button>
        ))}
      </nav>
    </header>
  );
}
