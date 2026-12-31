import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  Shield,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { QUEST_ASSETS, QuestQuestion, QuestWorld } from '../../data/quest';
import { questAudio } from '../../utils/questAudio';
import { SafeImage } from '../SafeImage';
import { SparkleBurst } from './SparkleBurst';

export interface BattleOutcome {
  victory: boolean;
  correctCount: number;
  wrongCount: number;
  totalAnswered: number;
  expEarned: number;
  coinsEarned: number;
  score: number;
  stars: number;
  remainingPlayerHp: number;
}

interface ShuffledQuestQuestion {
  id: string;
  question: string;
  explanation: string;
  options: { label: string; isCorrect: boolean }[];
}

interface QuestBattleProps {
  world: QuestWorld;
  playerName: string;
  playerLevel: number;
  muted: boolean;
  onToggleMute: () => void;
  onExit: () => void;
  onFinish: (outcome: BattleOutcome) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(questions: QuestQuestion[]): ShuffledQuestQuestion[] {
  return shuffle(questions).map((q) => ({
    id: q.id,
    question: q.question,
    explanation: q.explanation,
    options: shuffle(
      q.options.map((label, idx) => ({
        label,
        isCorrect: idx === q.correctIndex,
      }))
    ),
  }));
}

export function QuestBattle({
  world,
  playerName,
  playerLevel,
  muted,
  onToggleMute,
  onExit,
  onFinish,
}: QuestBattleProps) {
  const [deck, setDeck] = useState<ShuffledQuestQuestion[]>(() =>
    buildDeck(world.questions)
  );
  const [qIndex, setQIndex] = useState(0);
  const [playerHp, setPlayerHp] = useState(world.playerMaxHp);
  const [monsterHp, setMonsterHp] = useState(world.monsterMaxHp);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [expEarned, setExpEarned] = useState(0);
  const [combo, setCombo] = useState(0);
  const [effectState, setEffectState] = useState<'idle' | 'hero-attack' | 'monster-attack'>('idle');
  const [effectNonce, setEffectNonce] = useState(0);

  const currentQuestion = deck[qIndex % deck.length];
  const isAnswered = pickedIndex !== null;

  useEffect(() => {
    if (!isAnswered) {
      setShowExplanation(false);
      return;
    }
    const t = window.setTimeout(() => setShowExplanation(true), 320);
    return () => window.clearTimeout(t);
  }, [isAnswered, qIndex]);
  const correctOptionIndex = currentQuestion.options.findIndex((o) => o.isCorrect);
  const isCorrect = isAnswered && pickedIndex === correctOptionIndex;

  const playerHpPct = Math.max(0, Math.round((playerHp / world.playerMaxHp) * 100));
  const monsterHpPct = Math.max(0, Math.round((monsterHp / world.monsterMaxHp) * 100));

  const battleEnded = playerHp <= 0 || monsterHp <= 0;

  const handleSelectOption = useCallback(
    (idx: number) => {
      if (isAnswered || battleEnded) return;
      if (idx < 0 || idx >= currentQuestion.options.length) return;
      setPickedIndex(idx);
      setEffectNonce((n) => n + 1);

      if (currentQuestion.options[idx].isCorrect) {
        const nextMonsterHp = Math.max(0, monsterHp - world.playerAttackDamage);
        setMonsterHp(nextMonsterHp);
        setCorrectCount((c) => c + 1);
        const expGain = 35 + combo * 5;
        setExpEarned((e) => e + expGain);
        setCombo((c) => c + 1);
        setEffectState('hero-attack');
        questAudio.play('battleCorrect');
      } else {
        const nextPlayerHp = Math.max(0, playerHp - world.monsterAttackDamage);
        setPlayerHp(nextPlayerHp);
        setWrongCount((w) => w + 1);
        setCombo(0);
        setEffectState('monster-attack');
        questAudio.play('battleWrong');
      }
    },
    [isAnswered, battleEnded, currentQuestion, monsterHp, playerHp, world, combo]
  );

  const handleContinue = useCallback(() => {
    if (!isAnswered) return;

    if (monsterHp <= 0) {
      // Calculate stars: 3 stars (0 wrong), 2 stars (1 wrong), 1 star (2+ wrong)
      const stars = wrongCount === 0 ? 3 : wrongCount === 1 ? 2 : 1;
      const totalExp = expEarned + world.rewards.expBase + (stars === 3 ? 50 : 0);
      const totalCoins = world.rewards.coinsBase + stars * 25;
      const score = correctCount * world.rewards.scorePerHit + stars * 50;
      questAudio.play('victory');
      onFinish({
        victory: true,
        correctCount,
        wrongCount,
        totalAnswered: correctCount + wrongCount,
        expEarned: totalExp,
        coinsEarned: totalCoins,
        score,
        stars,
        remainingPlayerHp: playerHp,
      });
      return;
    }

    if (playerHp <= 0) {
      questAudio.play('defeat');
      onFinish({
        victory: false,
        correctCount,
        wrongCount,
        totalAnswered: correctCount + wrongCount,
        expEarned: Math.max(20, expEarned),
        coinsEarned: correctCount * 10,
        score: correctCount * 40,
        stars: 0,
        remainingPlayerHp: 0,
      });
      return;
    }

    // Move to next question; reshuffle seamlessly if reaching end of deck
    if (qIndex + 1 >= deck.length) {
      setDeck(buildDeck(world.questions));
      setQIndex(0);
    } else {
      setQIndex((prev) => prev + 1);
    }
    setPickedIndex(null);
    setShowExplanation(false);
    setEffectState('idle');
  }, [
    isAnswered,
    monsterHp,
    playerHp,
    wrongCount,
    correctCount,
    expEarned,
    world,
    qIndex,
    deck.length,
    onFinish,
  ]);

  // Clear attack animation flag after brief pulse
  useEffect(() => {
    if (effectState === 'idle') return;
    const t = window.setTimeout(() => setEffectState('idle'), 560);
    return () => window.clearTimeout(t);
  }, [effectState, effectNonce]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter / ArrowRight to continue
  useEffect(() => {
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
        handleContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAnswered, handleSelectOption, handleContinue]);

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5 animate-siap-fade-up">
      {/* Top battle bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#0F2557] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Mundur ke Peta</span>
        </button>

        <div className="flex items-center gap-2.5">
          {combo >= 2 && (
            <span className="font-mono text-xs font-bold text-violet-700 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Combo x{combo}
            </span>
          )}
          <span className="font-mono text-xs font-semibold text-[#0F2557] tabular-nums">
            +{expEarned} EXP
          </span>
          <button
            type="button"
            onClick={onToggleMute}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center cursor-pointer"
            aria-label={muted ? 'Aktifkan suara game' : 'Matikan suara game'}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#2563EB]" />
            )}
          </button>
        </div>
      </div>

      {/* Arena Stage: Hero (left) vs Monster (right) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091533] via-[#0E1E4A] to-[#1E1B4B] border border-cyan-400/25 p-4 sm:p-6 text-white">
        {/* Background subtle glow orbs */}
        <div
          className="pointer-events-none absolute -top-20 -left-16 w-56 h-56 rounded-full bg-cyan-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-16 w-56 h-56 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: world.accent }}
          aria-hidden="true"
        />

        {/* World title header */}
        <div className="relative z-10 text-center mb-4">
          <p className="font-mono text-[11px] font-semibold tracking-widest uppercase" style={{ color: world.accent }}>
            {world.code} · {world.title}
          </p>
        </div>

        {/* Fighters grid */}
        <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-8 items-center">
          {/* Center Energy Beam Slash on Hero Attack */}
          {effectState === 'hero-attack' && (
            <div
              key={`beam-${effectNonce}`}
              className="pointer-events-none absolute inset-x-[22%] top-1/2 -translate-y-1/2 h-4 sm:h-6 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-white shadow-[0_0_28px_rgba(34,211,238,0.95)] animate-quest-beam-right z-20"
              aria-hidden="true"
            />
          )}

          {/* PLAYER SIDE (Left) */}
          <div className="space-y-2.5 min-w-0">
            <div className="relative mx-auto w-24 h-24 sm:w-36 sm:h-36">
              {effectState === 'monster-attack' && (
                <div
                  key={`shield-${effectNonce}`}
                  className="pointer-events-none absolute -inset-2 rounded-3xl border-4 border-violet-400 shadow-[0_0_32px_rgba(167,139,250,0.85)] animate-quest-shield-flash z-20"
                  aria-hidden="true"
                />
              )}
              {isAnswered && !isCorrect && (
                <span
                  key={`pdmg-${effectNonce}`}
                  className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 font-mono text-base sm:text-xl font-extrabold text-rose-400 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] animate-quest-float-damage whitespace-nowrap"
                >
                  -{world.monsterAttackDamage} HP
                </span>
              )}
              <div
                key={`hero-card-${effectState === 'hero-attack' ? effectNonce : effectState === 'monster-attack' ? `s${effectNonce}` : 'idle'}`}
                className={`w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-cyan-400/70 bg-[#0D1B3E] shadow-[0_0_24px_rgba(56,189,248,0.28)] ${
                  effectState === 'hero-attack'
                    ? 'animate-quest-lunge-right'
                    : effectState === 'monster-attack'
                    ? 'animate-quest-shake'
                    : ''
                }`}
              >
                <SafeImage
                  src={QUEST_ASSETS.adventurer}
                  alt={`Karakter ${playerName}`}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs font-semibold">
                <span className="truncate text-cyan-100">
                  {playerName} <span className="text-cyan-300 font-mono">L{playerLevel}</span>
                </span>
                <span className="font-mono text-emerald-300 tabular-nums shrink-0 inline-flex items-center gap-0.5">
                  <Heart className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                  {playerHp}
                </span>
              </div>
              <div className="h-2.5 sm:h-3 w-full rounded-full bg-white/15 overflow-hidden p-[1px]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    playerHpPct > 50
                      ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                      : playerHpPct > 25
                      ? 'bg-amber-400'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${playerHpPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* MONSTER SIDE (Right) */}
          <div className="space-y-2.5 min-w-0">
            <div className="relative mx-auto w-24 h-24 sm:w-36 sm:h-36">
              {isAnswered && isCorrect && (
                <span
                  key={`mdmg-${effectNonce}`}
                  className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 font-mono text-base sm:text-xl font-extrabold text-cyan-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] animate-quest-float-damage whitespace-nowrap"
                >
                  -{world.playerAttackDamage} HP
                </span>
              )}
              <div
                key={`monster-card-${effectState === 'hero-attack' ? effectNonce : effectState === 'monster-attack' ? `m${effectNonce}` : 'idle'}`}
                className={`w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 bg-[#0D1B3E] transition-opacity duration-500 ${
                  monsterHp <= 0 ? 'opacity-30 grayscale' : ''
                } ${
                  effectState === 'hero-attack'
                    ? 'animate-quest-shake'
                    : effectState === 'monster-attack'
                    ? 'animate-quest-lunge-left'
                    : ''
                }`}
                style={{ borderColor: world.accent }}
              >
                <SafeImage
                  src={world.monsterImage}
                  alt={world.monsterName}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs font-semibold">
                <span className="truncate text-white">{world.monsterName}</span>
                <span className="font-mono text-rose-300 tabular-nums shrink-0 inline-flex items-center gap-0.5">
                  <Shield className="w-3 h-3" style={{ color: world.accent }} />
                  {monsterHp}
                </span>
              </div>
              <div className="h-2.5 sm:h-3 w-full rounded-full bg-white/15 overflow-hidden p-[1px]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${monsterHpPct}%`,
                    background: `linear-gradient(90deg, ${world.accent}, #EC4899)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Question & A-D Choices Panel */}
      <section className="rounded-3xl bg-white border border-[#E2E8F0] p-4 sm:p-6 lg:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 text-[#2563EB]">
            <Swords className="w-3.5 h-3.5" />
            Pertanyaan {correctCount + wrongCount + (isAnswered ? 0 : 1)}
          </span>
          <span className="font-mono tabular-nums">
            Benar: {correctCount} · Salah: {wrongCount}
          </span>
        </div>

        <h2 className="font-display text-fluid-section font-bold text-[#0F2557] leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = pickedIndex === idx;
            const isRight = idx === correctOptionIndex;

            let classes =
              'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F2557] hover:border-[#2563EB] hover:bg-[#EFF6FF]';
            let letterClasses = 'bg-white border-[#CBD5E1] text-[#0F2557]';

            if (isAnswered) {
              if (isRight) {
                classes = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                letterClasses = 'bg-emerald-600 border-emerald-600 text-white';
              } else if (isSelected && !isRight) {
                classes = 'bg-rose-50 border-rose-400 text-rose-950';
                letterClasses = 'bg-rose-600 border-rose-600 text-white';
              } else {
                classes = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
                letterClasses = 'bg-white border-[#E2E8F0] text-[#94A3B8]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`relative w-full min-h-[54px] text-left rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${classes} ${
                  isAnswered && isRight && isCorrect ? 'animate-quest-energy-glow' : ''
                } ${
                  isAnswered && isSelected && !isRight ? 'animate-quest-shake' : ''
                } ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                {isAnswered && isRight && isCorrect && <SparkleBurst />}
                <span
                  className={`w-8 h-8 rounded-xl border font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${letterClasses}`}
                >
                  {LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-[15px] leading-relaxed flex-1 pt-0.5 min-w-0 break-words">
                  {opt.label}
                </span>
                {isAnswered && isRight && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                )}
                {isAnswered && isSelected && !isRight && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* Educational feedback after brief pause */}
        {isAnswered && showExplanation && (
          <div
            className={`rounded-2xl p-4 sm:p-5 border space-y-1.5 animate-siap-fade-up ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <p className="font-display text-sm font-bold">
              {isCorrect
                ? `Serangan Tepat! ${world.monsterName} terkena -${world.playerAttackDamage} HP (+${35 + (combo - 1) * 5} EXP)`
                : `Serangan Balasan! Kamu terkena -${world.monsterAttackDamage} HP · Jawaban benar: ${LETTERS[correctOptionIndex]}`}
            </p>
            <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        {isAnswered && showExplanation && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <span className="hidden md:inline text-xs text-[#64748B]">
              Tekan Enter untuk lanjut
            </span>
            <button
              type="button"
              onClick={handleContinue}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {monsterHp <= 0
                  ? 'Lihat Hasil Kemenangan'
                  : playerHp <= 0
                  ? 'Lihat Hasil Pertarungan'
                  : 'Serangan Berikutnya'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
