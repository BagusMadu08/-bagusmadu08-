import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MISSION_SECTIONS, QUIZ_QUESTIONS } from '../data/stemData';
import SectionHeaderBar from './SectionHeaderBar';

interface Part4QuizProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
}

export default function Part4Quiz({
  isCompleted,
  onComplete,
  onBackHome,
}: Part4QuizProps) {
  const meta = MISSION_SECTIONS[3];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>(
    {}
  );
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const scorePercent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  const chosenForCurrent = selectedAnswers[currentQuestion.id];
  const isCurrentAnswered = chosenForCurrent !== undefined;
  const isCurrentCorrect = chosenForCurrent === currentQuestion.correctIndex;

  const handleChooseOption = (optionIndex: number) => {
    if (isCurrentAnswered) return;
    const next = { ...selectedAnswers, [currentQuestion.id]: optionIndex };
    setSelectedAnswers(next);

    if (Object.keys(next).length === QUIZ_QUESTIONS.length && !isCompleted) {
      onComplete();
    }
  };

  const handleFinishQuiz = () => {
    if (answeredCount === QUIZ_QUESTIONS.length && !isCompleted) {
      onComplete();
    }
    setShowSummary(true);
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div className="space-y-8">
      <SectionHeaderBar
        meta={meta}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      {!showSummary ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Question Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="text-xs text-slate-500">
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
                </span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{currentQuestion.topic}</span>
              </div>

              <div className="font-mono text-xs text-slate-600 tabular-nums">
                Terjawab: {answeredCount}/{QUIZ_QUESTIONS.length}
              </div>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = chosenForCurrent === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;
                const letter = String.fromCharCode(65 + idx);

                let optionClass =
                  'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
                if (isCurrentAnswered) {
                  if (isCorrectOpt) {
                    optionClass =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (isSelected && !isCorrectOpt) {
                    optionClass =
                      'border-red-400 bg-red-50 text-red-950 font-medium';
                  } else {
                    optionClass = 'border-slate-200 bg-slate-50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isCurrentAnswered}
                    onClick={() => handleChooseOption(idx)}
                    className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${optionClass}`}
                  >
                    <span className="font-mono text-xs font-semibold pt-0.5 shrink-0">
                      {letter}.
                    </span>
                    <span className="flex-1 leading-relaxed">{opt}</span>
                    {isCurrentAnswered && isCorrectOpt && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isCurrentAnswered && isSelected && !isCorrectOpt && (
                      <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Explanation */}
            {isCurrentAnswered && (
              <div
                className={`rounded-xl border p-4 text-sm leading-relaxed ${
                  isCurrentCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                <p className="font-semibold mb-1">
                  {isCurrentCorrect
                    ? 'Jawaban Benar!'
                    : 'Jawaban Belum Tepat'}
                </p>
                <p className="text-xs sm:text-sm">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Question Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Sebelumnya</span>
              </button>

              {currentIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) =>
                      Math.min(QUIZ_QUESTIONS.length - 1, i + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={answeredCount < QUIZ_QUESTIONS.length}
                  onClick={handleFinishQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Award className="h-4 w-4 shrink-0" />
                  <span>Lihat Skor Akhir</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: Question Number Navigator & Back to Home */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Peta Nomor Soal
              </h3>

              <div className="grid grid-cols-4 gap-2">
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const ans = selectedAnswers[q.id];
                  const isAnswered = ans !== undefined;
                  const isRight = ans === q.correctIndex;
                  const isCurrent = idx === currentIndex;

                  let btnClass =
                    'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                  if (isAnswered) {
                    btnClass = isRight
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold'
                      : 'border-red-300 bg-red-50 text-red-900 font-semibold';
                  }
                  if (isCurrent) {
                    btnClass += ' ring-2 ring-sky-600';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`rounded-lg border py-2 font-mono text-xs tabular-nums transition-colors ${btnClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 pt-4 text-xs text-slate-600 space-y-2">
                <p>
                  Selesaikan seluruh {QUIZ_QUESTIONS.length} soal untuk mencatat ketuntasan Bagian 4.
                </p>
                {answeredCount === QUIZ_QUESTIONS.length && (
                  <button
                    type="button"
                    onClick={handleFinishQuiz}
                    className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                  >
                    Tampilkan Rangkuman Skor
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <button
                type="button"
                onClick={onBackHome}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Summary View */
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Bagian 4 Selesai · Evaluasi Misi Air Jernih Bagus</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {scorePercent >= 75
                  ? 'Hebat! Kamu Menguasai Konsep Filter & Pencemaran Air'
                  : 'Evaluasi Selesai — Mari Review Konsep yang Masih Perlu Diperkuat'}
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 text-center shrink-0">
              <p className="text-xs text-slate-500">Skor Akhir Kuis</p>
              <p className="font-mono text-3xl font-bold text-slate-900 tabular-nums mt-0.5">
                {scorePercent}
              </p>
              <p className="text-xs text-slate-600 font-mono tabular-nums">
                {correctCount}/{QUIZ_QUESTIONS.length} Benar
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Ringkasan Jawaban Per Topik
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isRight = selectedAnswers[q.id] === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-lg border p-4 text-xs space-y-1.5 ${
                      isRight
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-red-200 bg-red-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800">
                        Soal {idx + 1} · {q.topic}
                      </span>
                      <span
                        className={`font-semibold ${
                          isRight ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {isRight ? 'Benar' : 'Perlu Review'}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={handleRetryQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="h-4 w-4 shrink-0" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
