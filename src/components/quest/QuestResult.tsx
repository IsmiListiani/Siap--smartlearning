import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Map,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { QuestWorld } from '../../data/quest';
import { BattleOutcome } from './QuestBattle';

interface QuestResultProps {
  world: QuestWorld;
  nextWorld: QuestWorld | null;
  playerName: string;
  outcome: BattleOutcome;
  newlyUnlockedBadge: boolean;
  onRetry: () => void;
  onNextWorld: () => void;
  onBackToMap: () => void;
}

export function QuestResult({
  world,
  nextWorld,
  playerName,
  outcome,
  newlyUnlockedBadge,
  onRetry,
  onNextWorld,
  onBackToMap,
}: QuestResultProps) {
  const { victory } = outcome;
  const confetti = [
    { left: '14%', delay: '0ms', color: '#38BDF8' },
    { left: '28%', delay: '80ms', color: '#FBBF24' },
    { left: '46%', delay: '40ms', color: '#A78BFA' },
    { left: '64%', delay: '120ms', color: '#2DD4BF' },
    { left: '78%', delay: '70ms', color: '#F472B6' },
    { left: '90%', delay: '160ms', color: '#38BDF8' },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-siap-fade-up">
      <div className="relative overflow-hidden rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-8 lg:p-10 space-y-6">
        {victory && (
          <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center">
            {confetti.map((c, idx) => (
              <span
                key={idx}
                className="absolute w-3 h-3 rounded-sm animate-siap-confetti"
                style={{
                  left: c.left,
                  animationDelay: c.delay,
                  backgroundColor: c.color,
                }}
              />
            ))}
          </div>
        )}

        {/* Status Header */}
        <div className="text-center space-y-3">
          <div
            className={`mx-auto w-16 h-16 rounded-2xl text-white flex items-center justify-center animate-siap-pop ${
              victory
                ? 'bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 shadow-[0_0_28px_rgba(34,211,238,0.4)]'
                : 'bg-gradient-to-br from-slate-600 to-rose-700'
            }`}
          >
            {victory ? <Trophy className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
          </div>
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-wider ${
                victory ? 'text-[#2563EB]' : 'text-rose-600'
              }`}
            >
              {victory ? 'Kemenangan!' : 'Pertahanan Runtuh'} · {world.code}
            </p>
            <h1 className="mt-1 font-display text-fluid-title font-extrabold text-[#0F2557]">
              {victory
                ? `${world.monsterName} Berhasil Dikalahkan!`
                : `Coba Lagi Melawan ${world.monsterName}`}
            </h1>
            <p className="mt-1.5 text-sm text-[#475569] max-w-lg mx-auto">
              {victory
                ? `Luar biasa, ${playerName}! Pengetahuanmu menembus pertahanan ${world.title}.`
                : `Jangan menyerah, ${playerName}! Tinjau ringkasan di bawah lalu ulangi pertarungan untuk meraih kemenangan.`}
            </p>
          </div>

          {victory && (
            <div className="flex items-center justify-center gap-2.5 pt-1">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className="animate-siap-pop"
                  style={{ animationDelay: `${s * 110}ms` }}
                >
                  <Star
                    className={`w-10 h-10 ${
                      s <= outcome.stars
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-200 fill-slate-100'
                    }`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reward Metrics */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-3.5 sm:p-5 text-center">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-[#64748B]">Benar</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold text-[#059669] tabular-nums">
              {outcome.correctCount}/{outcome.totalAnswered}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-[#64748B]">EXP</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold text-[#6D28D9] tabular-nums">
              +{outcome.expEarned}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-[#64748B]">Koin</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold text-amber-600 tabular-nums inline-flex items-center justify-center gap-1">
              <Coins className="w-4 h-4 shrink-0" />+{outcome.coinsEarned}
            </p>
          </div>
        </div>

        {/* Animated Badge Reward */}
        {victory && (
          <div className="rounded-2xl bg-gradient-to-r from-[#091533] via-[#0F2557] to-[#1E1B4B] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-siap-pop">
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border-2 border-white/30"
                style={{ backgroundColor: `${world.badge.color}33` }}
              >
                <Award className="w-6 h-6" style={{ color: world.badge.color }} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-cyan-300 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {newlyUnlockedBadge ? 'Badge Baru Terbuka!' : 'Badge Dunia'}
                </p>
                <p className="font-display text-base font-extrabold truncate">
                  {world.badge.name}
                </p>
                <p className="text-xs text-blue-200">{world.badge.description}</p>
              </div>
            </div>
            <div className="font-mono text-xs font-semibold text-cyan-200 tabular-nums shrink-0 sm:text-right">
              Skor +{outcome.score} pt
            </div>
          </div>
        )}

        {/* Knowledge Takeaways */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-2.5">
          <h2 className="font-display text-sm font-bold text-[#0F2557]">
            Ringkasan Pengetahuan yang Dipelajari
          </h2>
          <ul className="space-y-2">
            {world.knowledgeTakeaways.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 Required Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onRetry}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] hover:bg-[#E0ECFF] text-[#0F2557] font-display font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Battle</span>
          </button>

          {victory && nextWorld && (
            <button
              type="button"
              onClick={onNextWorld}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0F2557] via-[#2563EB] to-[#6D28D9] text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lanjut ke Dunia Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onBackToMap}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Map className="w-4 h-4" />
            <span>Kembali ke Peta Petualangan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
