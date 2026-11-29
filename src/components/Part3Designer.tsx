import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  FILTER_MATERIALS,
  MISSION_SECTIONS,
  MaterialId,
  SimulationResult,
  evaluateFilterDesign,
} from '../data/stemData';
import SectionHeaderBar from './SectionHeaderBar';

interface Part3DesignerProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

interface TrialRecord {
  trialNo: number;
  layersLabel: string;
  costRp: number;
  clarityPercent: number;
  turbidityNtu: number;
  odorStatus: string;
  isSuccess: boolean;
}

const SLOT_LABELS = [
  'Lapisan 1 (Paling Atas — Air Masuk)',
  'Lapisan 2 (Atas Tengah)',
  'Lapisan 3 (Tengah)',
  'Lapisan 4 (Bawah Tengah)',
  'Lapisan 5 (Paling Bawah — Dekat Corong)',
];

function LayerTextureSvg({
  matId,
  y,
  height,
}: {
  matId: MaterialId | null;
  y: number;
  height: number;
}) {
  if (!matId) {
    return (
      <g>
        <rect
          x="74"
          y={y}
          width="132"
          height={height}
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeDasharray="4 3"
          strokeWidth="1"
        />
        <text
          x="140"
          y={y + height / 2 + 4}
          textAnchor="middle"
          fontSize="10"
          fill="#94A3B8"
        >
          Slot Kosong
        </text>
      </g>
    );
  }

  const mat = FILTER_MATERIALS.find((m) => m.id === matId)!;

  return (
    <g>
      <rect
        x="74"
        y={y}
        width="132"
        height={height}
        fill={mat.colorHex}
        opacity={mat.id === 'kapas' ? 0.95 : 0.35}
      />

      {mat.patternType === 'pebbles' && (
        <g fill={mat.colorHex} stroke={mat.accentHex} strokeWidth="0.9">
          <ellipse cx="94" cy={y + 12} rx="11" ry="6" />
          <ellipse cx="122" cy={y + 13} rx="12" ry="6.5" />
          <ellipse cx="152" cy={y + 11} rx="11" ry="6" />
          <ellipse cx="182" cy={y + 13} rx="12" ry="6.5" />
          <ellipse cx="106" cy={y + 27} rx="12" ry="6" />
          <ellipse cx="138" cy={y + 28} rx="13" ry="6.5" />
          <ellipse cx="170" cy={y + 27} rx="12" ry="6" />
        </g>
      )}

      {mat.patternType === 'fibers' && (
        <g stroke={mat.accentHex} strokeWidth="1.5" fill="none" opacity="0.85">
          <path d={`M78 ${y + 10} Q110 ${y + 20} 142 ${y + 8} T202 ${y + 14}`} />
          <path d={`M78 ${y + 22} Q115 ${y + 12} 150 ${y + 24} T202 ${y + 20}`} />
          <path d={`M78 ${y + 32} Q105 ${y + 26} 145 ${y + 34} T202 ${y + 31}`} />
        </g>
      )}

      {mat.patternType === 'coarse_sand' && (
        <g fill={mat.accentHex} opacity="0.8">
          {Array.from({ length: 18 }).map((_, i) => (
            <circle
              key={i}
              cx={84 + (i % 9) * 14 + (i % 2) * 3}
              cy={y + 10 + Math.floor(i / 9) * 18}
              r="3"
            />
          ))}
        </g>
      )}

      {mat.patternType === 'fine_sand' && (
        <g fill={mat.accentHex} opacity="0.85">
          {Array.from({ length: 36 }).map((_, i) => (
            <circle
              key={i}
              cx={80 + (i % 12) * 11}
              cy={y + 8 + Math.floor(i / 12) * 11}
              r="1.7"
            />
          ))}
        </g>
      )}

      {mat.patternType === 'charcoal' && (
        <g fill="#27272A" stroke="#09090B" strokeWidth="0.7">
          <polygon points={`82,${y + 6} 102,${y + 5} 100,${y + 19} 80,${y + 18}`} />
          <polygon points={`110,${y + 7} 134,${y + 5} 131,${y + 20} 108,${y + 19}`} />
          <polygon points={`142,${y + 6} 166,${y + 8} 162,${y + 20} 138,${y + 18}`} />
          <polygon points={`172,${y + 5} 198,${y + 7} 195,${y + 20} 170,${y + 18}`} />
          <polygon points={`92,${y + 22} 118,${y + 21} 115,${y + 35} 88,${y + 34}`} />
          <polygon points={`126,${y + 23} 154,${y + 21} 150,${y + 35} 123,${y + 34}`} />
          <polygon points={`162,${y + 22} 192,${y + 23} 188,${y + 35} 158,${y + 34}`} />
        </g>
      )}

      {mat.patternType === 'cotton' && (
        <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1">
          <ellipse cx="96" cy={y + height / 2} rx="19" ry="13" />
          <ellipse cx="130" cy={y + height / 2} rx="22" ry="14" />
          <ellipse cx="164" cy={y + height / 2} rx="21" ry="13" />
          <ellipse cx="188" cy={y + height / 2} rx="14" ry="12" />
        </g>
      )}

      <rect
        x="74"
        y={y}
        width="132"
        height={height}
        fill="none"
        stroke="#94A3B8"
        strokeWidth="0.75"
      />
    </g>
  );
}

export default function Part3Designer({
  isCompleted,
  onComplete,
  onBackHome,
  onNextSection,
}: Part3DesignerProps) {
  const meta = MISSION_SECTIONS[2];
  const [slots, setSlots] = useState<(MaterialId | null)[]>([
    'kerikil',
    null,
    null,
    null,
    null,
  ]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(1);
  const [isTesting, setIsTesting] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [trials, setTrials] = useState<TrialRecord[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentCost = slots.reduce((sum, id) => {
    if (!id) return sum;
    const mat = FILTER_MATERIALS.find((m) => m.id === id);
    return sum + (mat ? mat.costRp : 0);
  }, 0);

  const filledCount = slots.filter(Boolean).length;

  const handleAssignMaterial = (matId: MaterialId | null) => {
    setSlots((prev) => {
      const next = [...prev];
      next[activeSlotIndex] = matId;
      return next;
    });
    setResult(null);
  };

  const handleMoveSlot = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= slots.length) return;
    setSlots((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
    setActiveSlotIndex(target);
    setResult(null);
  };

  const handleReset = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setIsTesting(false);
    setSlots([null, null, null, null, null]);
    setActiveSlotIndex(0);
    setResult(null);
  };

  const handleRunTest = () => {
    if (isTesting) return;
    setIsTesting(true);
    setResult(null);

    timerRef.current = window.setTimeout(() => {
      const evaluated = evaluateFilterDesign(slots);
      setIsTesting(false);
      setResult(evaluated);

      const summaryLabels = slots
        .map((id) => {
          if (!id) return '—';
          const mat = FILTER_MATERIALS.find((m) => m.id === id);
          return mat ? mat.name.split(' ')[0] : id;
        })
        .join(' → ');

      setTrials((prev) => [
        {
          trialNo: prev.length + 1,
          layersLabel: summaryLabels,
          costRp: evaluated.totalCostRp,
          clarityPercent: evaluated.clarityPercent,
          turbidityNtu: evaluated.turbidityNtu,
          odorStatus: evaluated.odorStatus,
          isSuccess: evaluated.isSuccess,
        },
        ...prev.slice(0, 4),
      ]);

      if (evaluated.isSuccess && !isCompleted) {
        onComplete();
      }
    }, 1100);
  };

  return (
    <div className="space-y-8">
      <SectionHeaderBar
        meta={meta}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      {/* STEM Engineering Brief */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1 max-w-3xl">
          <p className="text-xs font-semibold text-sky-700">
            Tahap 3 · Laboratorium Rekayasa Filter Air Murah
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Susun lapisan bahan penyaring di dalam botol plastik bekas dari <strong>Lapisan 1 (Atas)</strong> hingga <strong>Lapisan 5 (Bawah)</strong>. Target tantangan: hasilkan air dengan kejernihan <strong>≥ 85%</strong>, <strong>tidak berbau</strong>, aliran lancar, dan total biaya bahan <strong>≤ Rp 10.000</strong>.
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-right shrink-0">
          <p className="text-[11px] text-slate-500">Total Biaya Rancangan</p>
          <p
            className={`font-mono text-base font-bold tabular-nums ${
              currentCost > 10000 ? 'text-red-700' : 'text-slate-900'
            }`}
          >
            Rp {currentCost.toLocaleString('id-ID')}{' '}
            <span className="text-xs font-normal text-slate-500">/ Rp 10.000</span>
          </p>
        </div>
      </div>

      {/* Two-Zone Virtual Engineering Lab */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Cutaway Bottle Visualization & Layer Order Controls */}
        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Penampang Botol Filter (1,5 L)
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {filledCount}/5 Lapisan Terisi
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* SVG Cutaway Bottle + Collection Beaker */}
              <div className="sm:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col items-center">
                <svg
                  viewBox="0 0 280 420"
                  className="w-full max-w-[260px]"
                  role="img"
                  aria-label="Diagram botol filter air berlapis dan gelas penampung"
                >
                  {/* Incoming Murky River Water Pour */}
                  <text
                    x="140"
                    y="16"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748B"
                    fontWeight="600"
                  >
                    Tuang Air Sungai Keruh (185 NTU)
                  </text>

                  {isTesting && (
                    <g>
                      <rect x="134" y="22" width="12" height="32" fill="#9A7146" opacity="0.85" rx="4" />
                      <circle cx="140" cy="40" r="2.5" fill="#78350F" className="animate-water-drop" />
                    </g>
                  )}

                  {/* Bottle top rim & body */}
                  <path
                    d="M68 44 L68 265 L122 308 L122 325 L158 325 L158 308 L212 265 L212 44"
                    fill="#FFFFFF"
                    stroke="#64748B"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Top murky water reservoir */}
                  <rect
                    x="74"
                    y="50"
                    width="132"
                    height="18"
                    fill={isTesting || result ? '#9A7146' : '#F1F5F9'}
                    opacity={isTesting || result ? 0.78 : 0.6}
                  />

                  {/* 5 Material Slots stacked from top to bottom */}
                  {slots.map((matId, idx) => (
                    <g
                      key={idx}
                      onClick={() => setActiveSlotIndex(idx)}
                      className="cursor-pointer"
                    >
                      <LayerTextureSvg
                        matId={matId}
                        y={68 + idx * 39}
                        height={39}
                      />
                      {activeSlotIndex === idx && (
                        <rect
                          x="72"
                          y={68 + idx * 39}
                          width="136"
                          height={39}
                          fill="none"
                          stroke="#0284C7"
                          strokeWidth="2.2"
                        />
                      )}
                      <text
                        x="58"
                        y={68 + idx * 39 + 23}
                        textAnchor="end"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight={activeSlotIndex === idx ? '700' : '500'}
                        fill={activeSlotIndex === idx ? '#0284C7' : '#64748B'}
                      >
                        L{idx + 1}
                      </text>
                    </g>
                  ))}

                  {/* Funnel neck */}
                  <polygon
                    points="74,263 206,263 155,306 125,306"
                    fill="#F8FAFC"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />

                  {/* Animated droplets falling into beaker */}
                  {isTesting && (
                    <g>
                      <circle cx="140" cy="336" r="3.5" fill="#38BDF8" className="animate-water-drop" />
                      <circle cx="140" cy="352" r="3" fill="#0284C7" className="animate-water-drop" />
                    </g>
                  )}

                  {/* Bottom Collection Beaker */}
                  <path
                    d="M90 342 L90 404 Q90 412 98 412 L182 412 Q190 412 190 404 L190 342"
                    fill="#FFFFFF"
                    stroke="#64748B"
                    strokeWidth="2"
                  />

                  {/* Collected output water */}
                  {(result || isTesting) && (
                    <path
                      d="M92 368 L92 403 Q92 410 99 410 L181 410 Q188 410 188 403 L188 368 Z"
                      fill={
                        result
                          ? result.waterOutputColor
                          : '#CBD5E1'
                      }
                      opacity="0.88"
                    />
                  )}
                  <text
                    x="140"
                    y="394"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#0F172A"
                    fontWeight="600"
                  >
                    {isTesting
                      ? 'Menyaring...'
                      : result
                      ? `Hasil: ${result.turbidityNtu} NTU`
                      : 'Wadah Penampung'}
                  </text>
                </svg>
              </div>

              {/* Interactive Slot List with Reorder Up/Down */}
              <div className="sm:col-span-6 space-y-2.5">
                <p className="text-xs font-semibold text-slate-700">
                  Urutan Lapisan (Atas → Bawah)
                </p>
                {slots.map((matId, idx) => {
                  const mat = FILTER_MATERIALS.find((m) => m.id === matId);
                  const isSelected = activeSlotIndex === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveSlotIndex(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveSlotIndex(idx);
                        }
                      }}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        isSelected
                          ? 'border-sky-600 bg-sky-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-slate-500">
                          Lapisan {idx + 1} {idx === 0 ? '(Atas)' : idx === 4 ? '(Dasar)' : ''}
                        </p>
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {mat ? mat.name : 'Pilih bahan di kanan...'}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveSlot(idx, -1)}
                          title="Geser ke atas"
                          className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === slots.length - 1}
                          onClick={() => handleMoveSlot(idx, 1)}
                          title="Geser ke bawah"
                          className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Material Picker, Run Test & Results */}
        <div className="space-y-5 lg:col-span-6">
          {/* Material Picker for Active Slot */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  Isi {SLOT_LABELS[activeSlotIndex]}
                </p>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Pilih Bahan untuk Lapisan {activeSlotIndex + 1}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleAssignMaterial(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Kosongkan</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FILTER_MATERIALS.map((mat) => {
                const isSelectedInActive = slots[activeSlotIndex] === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleAssignMaterial(mat.id)}
                    className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isSelectedInActive
                        ? 'border-sky-600 bg-sky-50 text-slate-900'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className="h-3 w-3 rounded-sm border border-slate-300 shrink-0"
                        style={{ backgroundColor: mat.colorHex }}
                      />
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        Rp {mat.costRp.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-slate-900 truncate">
                      {mat.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {mat.poreSize.split('(')[0].trim()}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Primary Simulation Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Reset Lapisan</span>
              </button>

              <button
                type="button"
                disabled={isTesting}
                onClick={handleRunTest}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <Play className="h-4 w-4 shrink-0" />
                <span>{isTesting ? 'Menguji Aliran Air...' : 'Uji Tuang Air Keruh'}</span>
              </button>
            </div>
          </div>

          {/* Simulation Test Output Card */}
          {result && (
            <div
              className={`rounded-xl border p-5 space-y-4 ${
                result.isSuccess
                  ? 'border-emerald-300 bg-emerald-50/70'
                  : 'border-amber-300 bg-amber-50/70'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {result.isSuccess ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Hasil Uji Saringan
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {result.headline}
                  </h3>
                </div>
              </div>

              {/* Quantitative Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <p className="text-[11px] text-slate-500">Kejernihan</p>
                  <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {result.clarityPercent}%
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <p className="text-[11px] text-slate-500">Kekeruhan</p>
                  <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {result.turbidityNtu} NTU
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <p className="text-[11px] text-slate-500">Kondisi Bau</p>
                  <p className="text-xs font-semibold text-slate-900 mt-0.5">
                    {result.odorStatus}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <p className="text-[11px] text-slate-500">Laju Aliran</p>
                  <p className="text-xs font-semibold text-slate-900 mt-0.5">
                    {result.flowRate}
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 list-disc pl-5">
                {result.feedbackPoints.map((pt, i) => (
                  <li key={i} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Trial History Comparison Table */}
          {trials.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Catatan Uji Coba Rekayasa
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-medium">Uji</th>
                      <th className="py-2 pr-3 font-medium">Susunan</th>
                      <th className="py-2 pr-3 font-medium">Kejernihan</th>
                      <th className="py-2 pr-3 font-medium">Biaya</th>
                      <th className="py-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {trials.map((t) => (
                      <tr key={t.trialNo}>
                        <td className="py-2 pr-3 font-mono tabular-nums text-slate-700">
                          #{t.trialNo}
                        </td>
                        <td className="py-2 pr-3 text-slate-700 max-w-[180px] truncate">
                          {t.layersLabel}
                        </td>
                        <td className="py-2 pr-3 font-mono tabular-nums font-semibold text-slate-900">
                          {t.clarityPercent}%
                        </td>
                        <td className="py-2 pr-3 font-mono tabular-nums text-slate-700">
                          Rp {t.costRp.toLocaleString('id-ID')}
                        </td>
                        <td className="py-2 font-medium">
                          {t.isSuccess ? (
                            <span className="text-emerald-700">Optimal</span>
                          ) : (
                            <span className="text-amber-700">Revisi</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Bagian 3 Selesai! Filter optimal berhasil dirancang.
                </span>
              ) : (
                <span>
                  Capai status <strong>Filter Optimal</strong> untuk menandai Bagian 3 selesai.
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Kembali ke Beranda</span>
              </button>
              <button
                type="button"
                onClick={onNextSection}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lanjut ke Bagian 4</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
