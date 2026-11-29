import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Droplets,
  RotateCcw,
} from 'lucide-react';
import {
  MISSION_SECTIONS,
  MissionPartId,
  SectionId,
} from '../data/stemData';

interface HomePageProps {
  completedParts: Record<MissionPartId, boolean>;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_river_school_1795916237051.jpg';

export default function HomePage({
  completedParts,
  onNavigate,
  onResetProgress,
}: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const completedCount = MISSION_SECTIONS.filter(
    (sec) => completedParts[sec.id]
  ).length;
  const totalCount = MISSION_SECTIONS.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const nextPart =
    MISSION_SECTIONS.find((sec) => !completedParts[sec.id]) ?? MISSION_SECTIONS[0];

  return (
    <div className="space-y-10">
      {/* Hero Section: 2-Column Balanced Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Problem Statement & Primary CTA */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-sky-700 font-semibold">IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Topik Pencemaran Air</span>
              <span aria-hidden="true">·</span>
              <span>Pendekatan STEM</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Misi Air Jernih Bagus: Menyelamatkan Air Sungai Belakang Sekolah
            </h1>

            {/* Core Problem Statement (Clean hairline container, no thick left border) */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-5">
              <p className="text-xs font-semibold tracking-wide text-sky-800 mb-1.5">
                Tantangan Masalah Lapangan
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug text-balance">
                “Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?”
              </p>
            </div>

            <p className="text-base leading-relaxed text-slate-600 max-w-2xl">
              Kamu berperan sebagai tim peneliti muda sekolah. Selidiki penyebab pencemaran air sungai, pelajari cara kerja bahan penyaring sederhana, rancang susunan filter paling jernih dengan biaya hemat, lalu buktikan pemahamanmu melalui kuis akhir.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(nextPart.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai Bagian 1: Misteri Air Keruh'
                    : completedCount === totalCount
                    ? 'Buka Ulang Bagian 1'
                    : `Lanjut Bagian ${nextPart.number}: ${nextPart.title}`}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" />
                  <span>Ulangi Progres</span>
                </button>
              )}
            </div>

            <div className="text-sm text-slate-600 font-mono tabular-nums">
              Progres:{' '}
              <span className="font-semibold text-slate-900">
                {completedCount}/{totalCount}
              </span>{' '}
              ({progressPercent}%)
            </div>
          </div>
        </div>

        {/* Right Column: High-Fidelity Contextual River Scene */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5 min-h-[280px]">
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE_PATH}
              alt="Kondisi sungai di belakang sekolah SMP dengan air tampak keruh kecokelatan"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover lg:h-full"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-200 via-sky-100 to-slate-200 p-6 text-center">
              <Droplets className="h-12 w-12 text-sky-700 mb-3" />
              <p className="font-display font-semibold text-slate-800">
                Sungai Belakang Sekolah
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Lokasi pengambilan sampel air keruh dan berbau
              </p>
            </div>
          )}

          {/* Measured contrast scrim overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 text-white">
            <p className="text-xs font-medium text-sky-200">
              Lokasi Studi Kasus · Sungai Belakang Sekolah
            </p>
            <p className="mt-1 text-sm font-medium leading-snug text-white">
              Air sungai berubah cokelat keruh akibat limpasan tanah, limbah organik, dan deterjen sekitar.
            </p>
          </div>
        </div>
      </section>

      {/* STEM 4-Pillar Row below Hero Split */}
      <section aria-label="Kerangka STEM Misi Air Jernih" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-xs font-semibold text-sky-700">S · Sains</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900">
            Analisis Pencemaran Air
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Mengukur kekeruhan (NTU), pH, bau, serta mengidentifikasi polutan fisika, kimia, dan biologi.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-xs font-semibold text-sky-700">T · Teknologi</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900">
            Media Filtrasi & Adsorpsi
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Memanfaatkan sifat pori kerikil, ijuk, pasir, kapas, dan daya serap mikro-pori arang aktif.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-xs font-semibold text-sky-700">E · Rekayasa</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900">
            Desain Filter Bertingkat
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Menyusun urutan lapisan dalam botol bekas, menguji aliran, dan memperbaiki desain jika tersumbat.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-xs font-semibold text-sky-700">M · Matematika</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900">
            Efisiensi Biaya & Skor Uji
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Menghitung total biaya bahan lokal (target ≤ Rp 10.000) dan persentase penurunan kekeruhan.
          </p>
        </div>
      </section>

      {/* Sequential 4-Part Menu */}
      <section aria-labelledby="menu-misi-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="menu-misi-heading"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900"
            >
              Menu 4 Bagian Misi Beruntun
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ikuti langkah 1 sampai 4 secara berurutan. Bagian yang telah diselesaikan otomatis ditandai centang.
            </p>
          </div>
          <div className="w-full sm:w-56">
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
              <span>Ketuntasan Misi</span>
              <span className="font-semibold text-slate-900">{progressPercent}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MISSION_SECTIONS.map((sec) => {
            const isDone = completedParts[sec.id];
            const isNextUp = !isDone && nextPart.id === sec.id;

            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`group flex flex-col justify-between rounded-xl border p-6 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isDone
                    ? 'border-emerald-200 bg-white hover:border-emerald-400'
                    : isNextUp
                    ? 'border-sky-300 bg-white hover:border-sky-500'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-sky-700">
                        Bagian {sec.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{sec.duration}</span>
                    </div>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Circle className="h-4 w-4 shrink-0" />
                        <span>{isNextUp ? 'Langkah Berikutnya' : 'Belum Selesai'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {sec.number}. {sec.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {sec.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-500">{sec.stemFocus}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-sky-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                    <span>{isDone ? 'Buka Lagi' : 'Masuk Bagian'}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
