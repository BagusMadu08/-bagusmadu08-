import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Eye,
  FlaskConical,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  MISSION_SECTIONS,
  MYSTERY_QUESTIONS,
  WATER_SAMPLES,
  WaterSample,
} from '../data/stemData';
import SectionHeaderBar from './SectionHeaderBar';

interface Part1MysteryProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

type PollutantLens = 'physical' | 'chemical' | 'biological';

const COMPARISON_IMAGE_PATH =
  '/src/assets/images/sample_water_comparison_1795916237102.jpg';

export default function Part1Mystery({
  isCompleted,
  onComplete,
  onBackHome,
  onNextSection,
}: Part1MysteryProps) {
  const meta = MISSION_SECTIONS[0];
  const [selectedSampleId, setSelectedSampleId] =
    useState<WaterSample['id']>('sungai');
  const [activeLens, setActiveLens] = useState<PollutantLens>('physical');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [imgFailed, setImgFailed] = useState(false);

  const sample =
    WATER_SAMPLES.find((s) => s.id === selectedSampleId) ?? WATER_SAMPLES[0];

  const correctCount = MYSTERY_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const allCorrect = correctCount === MYSTERY_QUESTIONS.length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);

    const solved = MYSTERY_QUESTIONS.every(
      (q) => nextAnswers[q.id] === q.correctIndex
    );
    if (solved && !isCompleted) {
      onComplete();
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeaderBar
        meta={meta}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      {/* Problem context strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1 max-w-3xl">
          <p className="text-xs font-semibold text-sky-700">
            Tahap 1 · Investigasi Fenomena Pencemaran Air
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Pilih ketiga sampel air di bawah ini untuk membandingkan kekeruhan (NTU), tingkat keasaman (pH), bau, serta kandungan polutan di bawah kaca pembesar laboratorium, lalu jawab 3 pertanyaan analisis di sebelah kanan.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
          Analisis Selesai:{' '}
          <span className="font-semibold text-slate-900">
            {correctCount}/{MYSTERY_QUESTIONS.length}
          </span>
        </div>
      </div>

      {/* Two-Zone Educational Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Interactive Water Quality Lab Stage */}
        <div className="space-y-6 lg:col-span-7">
          {/* Sample Selector Tabs */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Meja Uji Sampel Air
              </h2>
              <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
                {WATER_SAMPLES.map((item) => {
                  const active = item.id === sample.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSampleId(item.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.id === 'sungai'
                        ? 'Air Sungai Sekolah'
                        : item.id === 'selokan'
                        ? 'Air Saluran Kantin'
                        : 'Air Bersih Kontrol'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive SVG Beaker + Visual Comparison */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 items-stretch">
              {/* Interactive Dynamic Beaker & Microscope */}
              <div className="sm:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Gelas Ukur 100 mL</span>
                  <span className="font-mono tabular-nums">{sample.turbidityNtu} NTU</span>
                </div>

                <svg
                  viewBox="0 0 180 200"
                  className="my-3 h-48 w-full max-w-[180px]"
                  role="img"
                  aria-label={`Visualisasi gelas ukur berisi ${sample.name}`}
                >
                  {/* Beaker glass outline */}
                  <path
                    d="M40 24 L40 166 Q40 176 50 176 L130 176 Q140 176 140 166 L140 24"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                  />
                  {/* Liquid fill */}
                  <path
                    d="M42 64 L42 165 Q42 174 51 174 L129 174 Q138 174 138 165 L138 64 Z"
                    fill={sample.liquidHex}
                    opacity={sample.id === 'bersih' ? 0.45 : 0.88}
                  />
                  {/* Surface meniscus */}
                  <ellipse
                    cx="90"
                    cy="64"
                    rx="48"
                    ry="5"
                    fill={sample.liquidHex}
                    opacity={sample.id === 'bersih' ? 0.65 : 0.95}
                    stroke="#64748B"
                    strokeWidth="0.75"
                  />

                  {/* Dynamic suspended particles based on sample & lens */}
                  {sample.sedimentDensity !== 'none' && (
                    <g>
                      {/* Physical particles: mud & leaf bits */}
                      <circle cx="62" cy="95" r="3" fill="#4B3621" opacity={activeLens === 'physical' ? 1 : 0.45} />
                      <circle cx="105" cy="112" r="2.5" fill="#3E2723" opacity={activeLens === 'physical' ? 1 : 0.45} />
                      <circle cx="80" cy="142" r="3.5" fill="#4B3621" opacity={activeLens === 'physical' ? 1 : 0.45} />
                      <ellipse cx="116" cy="154" rx="5" ry="2.2" fill="#3F6212" opacity={activeLens === 'physical' ? 0.95 : 0.35} />
                      <ellipse cx="66" cy="166" rx="18" ry="3.5" fill="#452719" opacity="0.75" />
                      {sample.sedimentDensity === 'high' && (
                        <>
                          <circle cx="92" cy="84" r="2.5" fill="#5D4037" />
                          <circle cx="54" cy="126" r="2" fill="#3E2723" />
                          <circle cx="122" cy="130" r="3" fill="#4B3621" />
                        </>
                      )}

                      {/* Chemical indicators (molecules / foam) */}
                      {activeLens === 'chemical' && (
                        <g>
                          <circle cx="72" cy="78" r="4" fill="none" stroke="#F8FAFC" strokeWidth="1.5" />
                          <circle cx="96" cy="100" r="3.5" fill="none" stroke="#F8FAFC" strokeWidth="1.5" />
                          <circle cx="114" cy="82" r="3" fill="none" stroke="#F8FAFC" strokeWidth="1.5" />
                          <circle cx="84" cy="124" r="4.5" fill="none" stroke="#F8FAFC" strokeWidth="1.5" />
                        </g>
                      )}

                      {/* Biological indicators (microbes/algae) */}
                      {activeLens === 'biological' && (
                        <g>
                          <ellipse cx="75" cy="104" rx="5" ry="2.5" fill="#84CC16" stroke="#ECFCCB" strokeWidth="1" />
                          <ellipse cx="108" cy="132" rx="4.5" ry="2.2" fill="#84CC16" stroke="#ECFCCB" strokeWidth="1" />
                          <circle cx="90" cy="118" r="2.5" fill="#A3E635" />
                        </g>
                      )}
                    </g>
                  )}

                  {/* Graduation ticks */}
                  <line x1="120" y1="70" x2="134" y2="70" stroke="#475569" strokeWidth="1.2" />
                  <line x1="124" y1="100" x2="134" y2="100" stroke="#475569" strokeWidth="1.2" />
                  <line x1="120" y1="130" x2="134" y2="130" stroke="#475569" strokeWidth="1.2" />
                  <line x1="124" y1="160" x2="134" y2="160" stroke="#475569" strokeWidth="1.2" />
                  <text x="104" y="73" fontSize="8" fill="#334155" fontFamily="monospace">80</text>
                  <text x="104" y="133" fontSize="8" fill="#334155" fontFamily="monospace">40</text>
                </svg>

                {/* Status label with explicit icon + text (never hue-only) */}
                <div
                  className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    sample.statusType === 'danger'
                      ? 'border-red-200 bg-red-50 text-red-800'
                      : sample.statusType === 'warning'
                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  }`}
                >
                  {sample.statusType === 'nominal' ? (
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{sample.statusLabel}</span>
                </div>
              </div>

              {/* Lab Readings & Quantitative Table */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-slate-500">{sample.location}</p>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                    {sample.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {sample.summary}
                  </p>
                </div>

                {/* Tabular numeric parameters */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Kekeruhan</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {sample.turbidityNtu} NTU
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                      Batas aman: ≤ 5 NTU
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Tingkat pH</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {sample.ph.toFixed(1).replace('.', ',')}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                      Netral: 6,5 – 8,5
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Zat Terlarut (TDS)</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {sample.tdsMgL} mg/L
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Bau & Warna</p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-900 leading-snug">
                      {sample.odor}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Magnifier / Pollutant Lens */}
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Search className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>Kaca Pembesar Jenis Polutan</span>
                </div>
                <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                  {(
                    [
                      { id: 'physical', label: 'Polutan Fisika' },
                      { id: 'chemical', label: 'Polutan Kimia' },
                      { id: 'biological', label: 'Polutan Biologi' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveLens(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        activeLens === tab.id
                          ? 'bg-white text-slate-900 shadow-xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 leading-relaxed flex items-start gap-3">
                <Eye className="h-4 w-4 text-sky-700 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900">
                    {activeLens === 'physical'
                      ? 'Temuan Fisika: '
                      : activeLens === 'chemical'
                      ? 'Temuan Kimia: '
                      : 'Temuan Biologi: '}
                  </span>
                  {sample.particles[activeLens]}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Lab Reference Card */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-5 bg-slate-100 min-h-[160px]">
              {!imgFailed ? (
                <img
                  src={COMPARISON_IMAGE_PATH}
                  alt="Perbandingan gelas beker berisi air sungai keruh kecokelatan dan air jernih hasil penyaringan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-4 text-center bg-slate-100">
                  <FlaskConical className="h-8 w-8 text-sky-700" />
                </div>
              )}
            </div>
            <div className="sm:col-span-7 p-5 flex flex-col justify-center space-y-2">
              <p className="text-xs font-semibold text-sky-700">
                Target Misi Rekayasa
              </p>
              <h3 className="font-display text-base font-bold text-slate-900">
                Dari 185 NTU Menuju Air Jernih (≤ 5 NTU)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Air sungai di sebelah kiri mengandung padatan tersuspensi dan senyawa bau. Dengan memahami jenis polutannya, kita dapat memilih media filter yang tepat untuk menghasilkan air sejernih gelas kanan.
              </p>
            </div>
          </div>
        </div>

        {/* Right Zone: Diagnostic Check to Solve Part 1 */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
                <Droplets className="h-4 w-4 shrink-0" />
                <span>Lembar Diagnosis Peneliti</span>
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Pecahkan Misteri Air Keruh
              </h2>
              <p className="text-sm text-slate-600">
                Jawab 3 pertanyaan berdasarkan data pengujian di samping untuk menyelesaikan Bagian 1.
              </p>
            </div>

            <div className="space-y-6">
              {MYSTERY_QUESTIONS.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="space-y-3 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0"
                  >
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const correctOpt = optIdx === q.correctIndex;
                        let btnStyle =
                          'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40';
                        if (isAnswered) {
                          if (selected && isRight) {
                            btnStyle =
                              'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                          } else if (selected && !isRight) {
                            btnStyle =
                              'border-red-400 bg-red-50 text-red-900 font-medium';
                          } else if (correctOpt && !isRight) {
                            btnStyle =
                              'border-emerald-200 bg-emerald-50/50 text-emerald-800';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-lg border p-3 text-xs leading-relaxed ${
                          isRight
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : 'border-amber-200 bg-amber-50 text-amber-900'
                        }`}
                      >
                        <span className="font-semibold">
                          {isRight ? 'Tepat! ' : 'Kurang tepat — coba periksa kembali: '}
                        </span>
                        {isRight
                          ? q.explanation
                          : 'Perhatikan kembali nilai NTU, jenis polutan, dan ukuran pori pada sampel di sebelah kiri.'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Completion Footer inside Part 1 */}
            <div className="border-t border-slate-200 pt-5 space-y-3">
              {allCorrect || isCompleted ? (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Bagian 1 Selesai!</p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      Kamu telah mengidentifikasi penyebab kekeruhan dan bau pada air sungai. Lanjutkan ke Bagian 2 untuk mengenal bahan penyaring murah.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Jawab seluruh 3 pertanyaan dengan benar untuk menandai Bagian 1 selesai.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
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
                  <span>Lanjut ke Bagian 2</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
