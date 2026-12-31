import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { LEARNING_MODULES } from '../data/modules';
import { QuizQuestion, QuizResultRecord } from '../types/app';
import { useQuestSound } from '../utils/questAudio';
import { SparkleBurst } from './quest/SparkleBurst';

interface ShuffledQuestion extends Omit<QuizQuestion, 'options' | 'correctIndex'> {
  options: { label: string; isCorrect: boolean }[];
}

interface QuizViewProps {
  bestScore: number | null;
  lastResult: QuizResultRecord | null;
  attempts: number;
  onFinishQuiz: (correct: number, total: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildShuffledQuiz(count: number): ShuffledQuestion[] {
  const pool = shuffleArray(QUIZ_QUESTIONS).slice(0, count);
  return pool.map((q) => {
    const mapped = q.options.map((label, idx) => ({
      label,
      isCorrect: idx === q.correctIndex,
    }));
    return {
      id: q.id,
      moduleId: q.moduleId,
      moduleNumber: q.moduleNumber,
      question: q.question,
      explanation: q.explanation,
      options: shuffleArray(mapped),
    };
  });
}

export function QuizView({
  bestScore,
  lastResult,
  attempts,
  onFinishQuiz,
}: QuizViewProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'result'>('intro');
  const [selectedCount, setSelectedCount] = useState<20 | 25>(25);
  const [questions, setQuestions] = useState<ShuffledQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<{ moduleNumber: number; isCorrect: boolean }[]>([]);
  const { muted, toggleMute, play } = useQuestSound();

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;

  useEffect(() => {
    if (!isAnswered) {
      setShowExplanation(false);
      return;
    }
    const timer = window.setTimeout(() => setShowExplanation(true), 320);
    return () => window.clearTimeout(timer);
  }, [isAnswered, currentIndex]);

  const startQuiz = (count: 20 | 25 = selectedCount) => {
    play('click');
    setSelectedCount(count);
    setQuestions(buildShuffledQuiz(count));
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setAnswers([]);
    setPhase('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (selectedOption !== null || !currentQuestion) return;
      if (optionIdx < 0 || optionIdx >= currentQuestion.options.length) return;
      setSelectedOption(optionIdx);
      const isCorrect = currentQuestion.options[optionIdx].isCorrect;
      play(isCorrect ? 'correct' : 'wrong');
      setAnswers((prev) => [
        ...prev,
        { moduleNumber: currentQuestion.moduleNumber, isCorrect },
      ]);
    },
    [selectedOption, currentQuestion, play]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      const correctTotal = answers.filter((a) => a.isCorrect).length;
      play('victory');
      onFinishQuiz(correctTotal, questions.length);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex, questions.length, answers, onFinishQuiz, play]);

  // Keyboard support: 1-4 / A-D to select option, Enter / ArrowRight for next question
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (!isAnswered) {
        if (['1', '2', '3', '4'].includes(key)) {
          e.preventDefault();
          handleSelectOption(Number(key) - 1);
        } else if (['a', 'b', 'c', 'd'].includes(key)) {
          e.preventDefault();
          handleSelectOption(key.charCodeAt(0) - 97);
        }
      } else if (key === 'enter' || key === 'arrowright') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isAnswered, handleSelectOption, handleNext]);

  const resultSummary = useMemo(() => {
    const total = answers.length || questions.length;
    const correct = answers.filter((a) => a.isCorrect).length;
    const wrong = total - correct;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    const byModule = LEARNING_MODULES.map((mod) => {
      const items = answers.filter((a) => a.moduleNumber === mod.number);
      const right = items.filter((a) => a.isCorrect).length;
      return {
        number: mod.number,
        title: mod.shortTitle,
        correct: right,
        total: items.length,
      };
    }).filter((m) => m.total > 0);

    return { total, correct, wrong, score, byModule };
  }, [answers, questions.length]);

  if (phase === 'intro') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-siap-fade-up">
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] p-4 sm:p-6 lg:p-10 space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 min-w-0">
              <p className="text-xs font-semibold text-[#6D28D9]">
                Menu Quiz Interaktif
              </p>
              <h1 className="font-display text-fluid-title font-extrabold tracking-tight text-[#0F2557]">
                Uji Pemahaman Kesiapan Diri
              </h1>
            </div>
            <button
              type="button"
              onClick={toggleMute}
              className="min-h-[42px] px-3 rounded-xl bg-[#F4F7FC] border border-[#E2E8F0] hover:bg-[#E0ECFF] text-xs font-semibold text-[#0F2557] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              aria-label={muted ? 'Aktifkan suara quiz' : 'Matikan suara quiz'}
            >
              {muted ? (
                <>
                  <VolumeX className="w-4 h-4 text-slate-500" />
                  <span className="hidden sm:inline">Suara OFF</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#2563EB]" />
                  <span className="hidden sm:inline">Suara ON</span>
                </>
              )}
            </button>
          </div>
          <p className="text-fluid-body text-[#475569] -mt-3">
            Setiap pertanyaan dirancang berbeda dari tantangan Game dan mencakup seluruh 5 modul pembelajaran. Urutan soal maupun pilihan A, B, C, dan D selalu diacak di setiap percobaan.
          </p>

          {/* Count selector */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#475569]">Pilih jumlah soal</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedCount(25)}
                className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                  selectedCount === 25
                    ? 'bg-[#E0ECFF]/70 border-[#2563EB]'
                    : 'bg-[#F4F7FC] border-[#E2E8F0] hover:border-[#93C5FD]'
                }`}
              >
                <p className="font-display text-base font-bold text-[#0F2557]">
                  25 Soal Lengkap
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  5 soal seimbang dari setiap modul pembelajaran.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setSelectedCount(20)}
                className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                  selectedCount === 20
                    ? 'bg-[#E0ECFF]/70 border-[#2563EB]'
                    : 'bg-[#F4F7FC] border-[#E2E8F0] hover:border-[#93C5FD]'
                }`}
              >
                <p className="font-display text-base font-bold text-[#0F2557]">
                  20 Soal Acak
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Latihan cepat yang diambil acak dari bank 25 soal.
                </p>
              </button>
            </div>
          </div>

          {/* Previous stats if any */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-5 border-t border-[#F1F5F9]">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Skor Terbaik</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0F2557] tabular-nums">
                {bestScore !== null ? `${bestScore}` : '—'}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Terakhir</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0F2557] tabular-nums">
                {lastResult ? `${lastResult.correct}/${lastResult.total}` : '—'}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Percobaan</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0F2557] tabular-nums">
                {attempts}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2">
            <div className="inline-flex items-center gap-2 text-xs text-[#64748B]">
              <Shuffle className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>Acak otomatis soal dan jawaban</span>
            </div>
            <button
              type="button"
              onClick={() => startQuiz(selectedCount)}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-semibold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <span>Mulai Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const passed = resultSummary.score >= 70;
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-siap-fade-up">
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#6D28D9] text-white flex items-center justify-center animate-siap-pop">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#2563EB]">
              Hasil Quiz Selesai
            </p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold text-[#0F2557] tabular-nums">
              {resultSummary.score}
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-[#475569] max-w-md mx-auto">
              {passed
                ? 'Pemahamanmu sudah sangat baik! Pertahankan dan terus terapkan pengetahuan ini dalam keseharian.'
                : 'Langkah belajar yang bagus! Coba tinjau kembali modul dengan jawaban salah lalu ulangi kuis.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-3.5 sm:p-5">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Benar</p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-[#059669] tabular-nums">
                {resultSummary.correct}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Salah</p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-[#DC2626] tabular-nums">
                {resultSummary.wrong}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#64748B]">Total Soal</p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-[#0F2557] tabular-nums">
                {resultSummary.total}
              </p>
            </div>
          </div>

          {/* Breakdown per module */}
          <div className="text-left space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0F2557]">
              Rincian per Modul
            </h2>
            <div className="space-y-2.5">
              {resultSummary.byModule.map((item) => {
                const pct = Math.round((item.correct / item.total) * 100);
                return (
                  <div key={item.number} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#334155]">
                      <span className="font-medium min-w-0 truncate">
                        Modul {item.number}: {item.title}
                      </span>
                      <span className="font-mono font-semibold tabular-nums shrink-0">
                        {item.correct}/{item.total}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startQuiz(selectedCount)}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('intro')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] hover:bg-[#E0ECFF] text-[#0F2557] font-display font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>Kembali ke Pengaturan Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100);
  const correctOptionIndex = currentQuestion.options.findIndex((o) => o.isCorrect);
  const isUserCorrect = isAnswered && selectedOption === correctOptionIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-siap-fade-up">
      {/* Progress bar header */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#475569] tabular-nums">
          <span className="min-w-0 truncate">
            Soal {currentIndex + 1} dari {questions.length} · Modul {currentQuestion.moduleNumber}
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <span>Benar: {answers.filter((a) => a.isCorrect).length}</span>
            <button
              type="button"
              onClick={toggleMute}
              className="min-h-[38px] px-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#E0ECFF] text-xs font-semibold text-[#0F2557] inline-flex items-center gap-1.5 cursor-pointer"
              aria-label={muted ? 'Aktifkan suara quiz' : 'Matikan suara quiz'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#2563EB]" />
              )}
              <span className="hidden sm:inline">{muted ? 'OFF' : 'ON'}</span>
            </button>
          </div>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#6D28D9] transition-all duration-300"
            style={{ width: `${Math.max(progressPct, 4)}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
        <h2 className="font-display text-fluid-section font-bold text-[#0F2557] leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRight = idx === correctOptionIndex;

            let optionClasses =
              'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F2557] hover:border-[#93C5FD] hover:bg-[#EFF6FF]';
            let letterClasses = 'bg-white text-[#0F2557] border-[#CBD5E1]';

            if (isAnswered) {
              if (isRight) {
                optionClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                letterClasses = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isSelected && !isRight) {
                optionClasses = 'bg-red-50 border-red-400 text-red-950';
                letterClasses = 'bg-red-600 text-white border-red-600';
              } else {
                optionClasses = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
                letterClasses = 'bg-white text-[#94A3B8] border-[#E2E8F0]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`relative w-full min-h-[52px] text-left rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${optionClasses} ${
                  isAnswered && isRight && isUserCorrect ? 'animate-quest-energy-glow' : ''
                } ${
                  isAnswered && isSelected && !isRight ? 'animate-quest-shake' : ''
                } ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                {isAnswered && isRight && isUserCorrect && <SparkleBurst />}
                <span
                  className={`w-8 h-8 rounded-xl border text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 ${letterClasses}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-[15px] leading-relaxed flex-1 pt-0.5">
                  {opt.label}
                </span>
                {isAnswered && isRight && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                )}
                {isAnswered && isSelected && !isRight && (
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant feedback with brief pause after sound effect */}
        {isAnswered && showExplanation && (
          <div
            className={`rounded-2xl p-5 space-y-1.5 border animate-siap-fade-up ${
              isUserCorrect
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                : 'bg-amber-50/80 border-amber-200 text-amber-950'
            }`}
          >
            <p className="font-display text-sm font-bold flex items-center gap-2">
              {isUserCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Jawaban Benar!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-amber-700" />
                  <span>
                    Kurang tepat · Jawaban benar: {OPTION_LETTERS[correctOptionIndex]}
                  </span>
                </>
              )}
            </p>
            <p className="text-sm leading-relaxed">
              {!isUserCorrect && (
                <span className="block font-medium mb-1">
                  “{currentQuestion.options[correctOptionIndex].label}”
                </span>
              )}
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action row */}
        {isAnswered && showExplanation && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <span className="hidden md:inline text-xs text-[#64748B]">
              Tekan Enter untuk lanjut
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>
                {currentIndex + 1 < questions.length ? 'Soal Selanjutnya' : 'Lihat Skor Akhir'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
