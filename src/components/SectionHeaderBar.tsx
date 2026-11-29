import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { MissionSectionMeta } from '../data/stemData';

interface SectionHeaderBarProps {
  meta: MissionSectionMeta;
  isCompleted: boolean;
  onBackHome: () => void;
}

export default function SectionHeaderBar({
  meta,
  isCompleted,
  onBackHome,
}: SectionHeaderBarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-mono font-medium text-sky-700">
            Bagian {meta.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{meta.stemFocus}</span>
          <span aria-hidden="true">·</span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              Selesai
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-medium text-slate-600">
              <Circle className="h-3.5 w-3.5 shrink-0" />
              Sedang Dipelajari
            </span>
          )}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {meta.number}. {meta.title}
        </h1>
      </div>

      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        <span>Kembali ke Beranda</span>
      </button>
    </div>
  );
}
