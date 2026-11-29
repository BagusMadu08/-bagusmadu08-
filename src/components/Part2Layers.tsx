import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Microscope,
  Sparkles,
} from 'lucide-react';
import {
  FILTER_MATERIALS,
  FilterMaterial,
  LAYER_MATCH_CHALLENGES,
  MISSION_SECTIONS,
  MaterialId,
} from '../data/stemData';
import SectionHeaderBar from './SectionHeaderBar';

interface Part2LayersProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

const MATERIALS_IMAGE_PATH =
  '/src/assets/images/materials_filter_kit_1795916237468.jpg';

function MaterialMicroDiagram({ material }: { material: FilterMaterial }) {
  // Visualizes pore spacing and what gets trapped vs what passes through
  const trapsCoarse =
    material.id === 'kerikil' || material.id === 'ijuk' || material.id === 'pasir_kasar';
  const trapsFine =
    material.id === 'pasir_halus' || material.id === 'kapas';
  const adsorbsOdor = material.id === 'arang';

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span className="font-semibold text-slate-800">
          Simulasi Penampang Mikro Lapisan
        </span>
        <span className="font-mono text-sky-700">{material.poreSize}</span>
      </div>

      <svg
        viewBox="0 0 320 175"
        className="w-full rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label={`Diagram cara kerja ${material.name}`}
      >
        {/* Incoming murky water zone */}
        <rect x="0" y="0" width="320" height="48" fill="#F5EFE6" />
        <text x="12" y="18" fontSize="10" fill="#64748B" fontWeight="600">
          Air Masuk (Kotoran + Bau + Lumpur)
        </text>
        {/* Downward arrows */}
        <path d="M80 26 L80 42 M76 38 L80 43 L84 38" stroke="#0284C7" strokeWidth="1.5" fill="none" />
        <path d="M160 26 L160 42 M156 38 L160 43 L164 38" stroke="#0284C7" strokeWidth="1.5" fill="none" />
        <path d="M240 26 L240 42 M236 38 L240 43 L244 38" stroke="#0284C7" strokeWidth="1.5" fill="none" />

        {/* Filter medium band */}
        <rect
          x="0"
          y="48"
          width="320"
          height="78"
          fill={material.colorHex}
          opacity="0.22"
        />

        {/* Material texture shapes */}
        {material.patternType === 'pebbles' && (
          <g fill={material.colorHex} stroke={material.accentHex} strokeWidth="1.2">
            <ellipse cx="36" cy="70" rx="18" ry="11" />
            <ellipse cx="88" cy="72" rx="20" ry="12" />
            <ellipse cx="145" cy="68" rx="19" ry="11" />
            <ellipse cx="204" cy="72" rx="21" ry="12" />
            <ellipse cx="268" cy="70" rx="22" ry="11" />
            <ellipse cx="58" cy="102" rx="21" ry="12" />
            <ellipse cx="118" cy="104" rx="18" ry="11" />
            <ellipse cx="176" cy="102" rx="20" ry="12" />
            <ellipse cx="238" cy="104" rx="19" ry="11" />
            <ellipse cx="294" cy="102" rx="16" ry="11" />
          </g>
        )}

        {material.patternType === 'fibers' && (
          <g stroke={material.accentHex} strokeWidth="2" fill="none" opacity="0.8">
            <path d="M10 60 Q70 76 130 58 T250 66 T310 58" />
            <path d="M10 78 Q80 62 150 82 T270 72 T310 84" />
            <path d="M10 96 Q60 112 140 92 T240 104 T310 94" />
            <path d="M10 112 Q90 98 165 114 T280 108 T310 116" />
          </g>
        )}

        {material.patternType === 'coarse_sand' && (
          <g fill={material.accentHex} opacity="0.75">
            {Array.from({ length: 36 }).map((_, idx) => {
              const cx = 18 + (idx % 12) * 26 + ((idx % 2) * 8);
              const cy = 62 + Math.floor(idx / 12) * 24;
              return <circle key={idx} cx={cx} cy={cy} r="5.2" />;
            })}
          </g>
        )}

        {material.patternType === 'fine_sand' && (
          <g fill={material.accentHex} opacity="0.85">
            {Array.from({ length: 90 }).map((_, idx) => {
              const cx = 10 + (idx % 18) * 17 + ((idx % 2) * 4);
              const cy = 56 + Math.floor(idx / 18) * 14;
              return <circle key={idx} cx={cx} cy={cy} r="2.6" />;
            })}
          </g>
        )}

        {material.patternType === 'charcoal' && (
          <g fill="#27272A" stroke="#09090B" strokeWidth="1">
            <polygon points="22,60 54,56 60,78 28,82" />
            <polygon points="80,58 118,62 114,84 74,80" />
            <polygon points="140,56 176,60 172,82 136,78" />
            <polygon points="196,60 236,56 232,80 192,84" />
            <polygon points="256,58 296,62 292,84 252,80" />
            <polygon points="44,92 84,88 80,114 40,112" />
            <polygon points="108,90 148,94 144,118 104,114" />
            <polygon points="172,92 212,88 208,116 168,112" />
            <polygon points="236,90 278,94 274,116 232,114" />
          </g>
        )}

        {material.patternType === 'cotton' && (
          <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2">
            <ellipse cx="45" cy="86" rx="38" ry="26" />
            <ellipse cx="115" cy="86" rx="42" ry="28" />
            <ellipse cx="195" cy="86" rx="44" ry="27" />
            <ellipse cx="272" cy="86" rx="40" ry="26" />
          </g>
        )}

        {/* Trapped pollutant indicators */}
        {trapsCoarse && (
          <g>
            <ellipse cx="110" cy="54" rx="9" ry="4" fill="#3F6212" />
            <rect x="200" y="50" width="14" height="5" rx="2" fill="#78350F" />
          </g>
        )}
        {trapsFine && (
          <g>
            <circle cx="95" cy="64" r="2.2" fill="#78350F" />
            <circle cx="155" cy="70" r="2.2" fill="#78350F" />
            <circle cx="225" cy="66" r="2.2" fill="#78350F" />
          </g>
        )}
        {adsorbsOdor && (
          <g>
            <circle cx="96" cy="72" r="3" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="156" cy="70" r="3" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="212" cy="102" r="3" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* Outgoing water zone */}
        <rect
          x="0"
          y="126"
          width="320"
          height="49"
          fill={adsorbsOdor || trapsFine ? '#E0F2FE' : '#F1F5F9'}
        />
        <text x="12" y="154" fontSize="10" fill="#0F172A" fontWeight="600">
          {adsorbsOdor
            ? 'Hasil: Molekul bau & warna terserap pada pori arang'
            : trapsFine
            ? 'Hasil: Lumpur halus tertahan, air jauh lebih jernih'
            : 'Hasil: Kotoran besar tertahan, air lanjut ke lapisan bawah'}
        </text>
      </svg>
    </div>
  );
}

export default function Part2Layers({
  isCompleted,
  onComplete,
  onBackHome,
  onNextSection,
}: Part2LayersProps) {
  const meta = MISSION_SECTIONS[1];
  const [selectedMatId, setSelectedMatId] = useState<MaterialId>('kerikil');
  const [matchAnswers, setMatchAnswers] = useState<Record<string, MaterialId>>({});
  const [imgFailed, setImgFailed] = useState(false);

  const selectedMaterial =
    FILTER_MATERIALS.find((m) => m.id === selectedMatId) ?? FILTER_MATERIALS[0];

  const solvedMatches = LAYER_MATCH_CHALLENGES.filter(
    (c) => matchAnswers[c.id] === c.targetMaterialId
  ).length;
  const allMatched = solvedMatches === LAYER_MATCH_CHALLENGES.length;

  const handleMatchSelect = (challengeId: string, matId: MaterialId) => {
    const next = { ...matchAnswers, [challengeId]: matId };
    setMatchAnswers(next);

    const completedAll = LAYER_MATCH_CHALLENGES.every(
      (c) => next[c.id] === c.targetMaterialId
    );
    if (completedAll && !isCompleted) {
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

      {/* Visual Specimen Header */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 bg-slate-100 min-h-[190px]">
          {!imgFailed ? (
            <img
              src={MATERIALS_IMAGE_PATH}
              alt="Enam bahan murah penyaring air: kerikil, pasir kasar, pasir halus, arang aktif, ijuk, dan kapas"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 bg-slate-100">
              <Layers className="h-10 w-10 text-sky-700" />
            </div>
          )}
        </div>
        <div className="lg:col-span-7 p-6 flex flex-col justify-center space-y-2.5">
          <p className="text-xs font-semibold text-sky-700">
            Tahap 2 · Prinsip Filtrasi Bertingkat & Adsorpsi
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Bahan Murah di Sekitar Sekolah yang Bekerja sebagai Filter
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Setiap bahan penyaring memiliki ukuran celah (pori) dan cara kerja berbeda. Klik keenam kartu bahan di bawah ini untuk mempelajari fungsinya, lalu cocokkan perannya di bagian latihan agar siap merancang filter di Bagian 3.
          </p>
        </div>
      </section>

      {/* Two-Zone Layout: Material Selector & Inspector + Practice Check */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Interactive Material Explorer */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Pilih Bahan Penyaring untuk Diinspeksi
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                6 Bahan Lokal
              </span>
            </div>

            {/* 6 Material Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FILTER_MATERIALS.map((mat) => {
                const active = mat.id === selectedMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedMatId(mat.id)}
                    className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      active
                        ? 'border-sky-600 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-sm border border-slate-300 shrink-0"
                        style={{ backgroundColor: mat.colorHex }}
                      />
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        Rp {mat.costRp.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-sm font-bold text-slate-900 truncate">
                      {mat.name}
                    </p>
                    <p className="text-[11px] text-slate-600 truncate">
                      {mat.mechanism}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detailed Inspector for Selected Material */}
            <div className="border-t border-slate-100 pt-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-700">
                    {selectedMaterial.mechanism}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {selectedMaterial.name}
                  </h3>
                </div>
                <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  Estimasi Biaya: Rp {selectedMaterial.costRp.toLocaleString('id-ID')}
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedMaterial.roleSummary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Ukuran Pori</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900 font-mono">
                    {selectedMaterial.poreSize}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Menangkap / Menyerap</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900">
                    {selectedMaterial.trappedTarget}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Posisi Ideal</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900">
                    {selectedMaterial.idealPosition}
                  </p>
                </div>
              </div>

              <MaterialMicroDiagram material={selectedMaterial} />

              <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3.5 flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                <Microscope className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Konsep Sains: </span>
                  {selectedMaterial.scienceFact}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Interactive Role Matching Check */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-sky-700">
                  Latihan Pemahaman Fungsi Lapisan
                </span>
                <span className="font-mono tabular-nums text-slate-600">
                  {solvedMatches}/{LAYER_MATCH_CHALLENGES.length} Tepat
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Cocokkan Bahan dengan Perannya
              </h2>
              <p className="text-sm text-slate-600">
                Pilih bahan penyaring yang paling sesuai untuk setiap peran berikut agar Bagian 2 selesai.
              </p>
            </div>

            <div className="space-y-5">
              {LAYER_MATCH_CHALLENGES.map((challenge, idx) => {
                const chosen = matchAnswers[challenge.id];
                const isRight = chosen === challenge.targetMaterialId;
                const hasChosen = chosen !== undefined;

                return (
                  <div
                    key={challenge.id}
                    className="space-y-2.5 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="text-sm font-medium text-slate-900 leading-snug">
                      {idx + 1}. {challenge.clue}
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {FILTER_MATERIALS.filter((m) =>
                        ['kerikil', 'pasir_halus', 'arang', 'kapas'].includes(m.id)
                      ).map((opt) => {
                        const selected = chosen === opt.id;
                        let style =
                          'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                        if (selected) {
                          style = isRight
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                            : 'border-red-400 bg-red-50 text-red-900 font-semibold';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleMatchSelect(challenge.id, opt.id)}
                            className={`rounded-lg border px-3 py-2 text-xs text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${style}`}
                          >
                            {opt.name}
                          </button>
                        );
                      })}
                    </div>

                    {hasChosen && (
                      <p
                        className={`text-xs font-medium ${
                          isRight ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {isRight
                          ? 'Benar! Bahan ini memang berperan untuk tugas tersebut.'
                          : 'Belum sesuai — cek kembali kartu informasi bahan di samping.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer Controls */}
            <div className="border-t border-slate-200 pt-5 space-y-3">
              {allMatched || isCompleted ? (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Bagian 2 Selesai!</p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      Kamu sudah memahami peran filtrasi mekanis dan adsorpsi. Sekarang saatnya merakit filtermu di Bagian 3!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>
                    Cocokkan keempat peran lapisan di atas dengan benar untuk menandai Bagian 2 selesai.
                  </span>
                </div>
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
                  <span>Lanjut ke Bagian 3</span>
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
