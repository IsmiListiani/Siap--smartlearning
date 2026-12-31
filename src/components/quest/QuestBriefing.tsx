import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Swords,
} from 'lucide-react';
import { QuestWorld } from '../../data/quest';
import { SafeImage } from '../SafeImage';

interface QuestBriefingProps {
  world: QuestWorld;
  onBack: () => void;
  onStartBattle: () => void;
}

export function QuestBriefing({
  world,
  onBack,
  onStartBattle,
}: QuestBriefingProps) {
  const { briefing } = world;

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-siap-fade-up">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#0F2557] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Peta</span>
        </button>
        <span
          className="font-mono text-xs font-semibold px-3 py-1 rounded-xl bg-[#0F2557] text-white"
        >
          {world.code} · {world.title}
        </span>
      </div>

      <article className="rounded-3xl bg-white border border-[#E2E8F0] overflow-hidden">
        {/* Header visual banner */}
        <div className="relative bg-gradient-to-br from-[#091533] via-[#0F2557] to-[#1E1B4B] p-5 sm:p-7 text-white grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7 space-y-2 min-w-0">
            <p className="text-xs font-semibold text-cyan-300 inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Bekal Materi Sebelum Battle
            </p>
            <h1 className="font-display text-fluid-title font-extrabold leading-tight">
              {briefing.title}
            </h1>
            <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
              Pahami ringkasan materi di bawah ini sebelum melawan{' '}
              <strong className="text-white">{world.monsterName}</strong> (HP{' '}
              <span className="font-mono tabular-nums">{world.monsterMaxHp}</span>).
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/20 bg-white aspect-[16/10]">
              <SafeImage
                src={briefing.illustration}
                alt={briefing.illustrationAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Learning content body */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-[#0F2557]">
              Penjelasan Singkat
            </h2>
            <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              {briefing.summaryText}
            </p>
            <ul className="space-y-2 pt-1">
              {briefing.keyPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#1E293B] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#EDE9FE]/65 border border-[#DDD6FE] p-4 sm:p-5 space-y-1.5">
              <p className="font-display text-sm font-bold text-[#5B21B6] inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 shrink-0" />
                Fakta Menarik
              </p>
              <p className="text-xs sm:text-sm text-[#3B0764] leading-relaxed">
                {briefing.funFact}
              </p>
            </div>
            <div className="rounded-2xl bg-[#E0ECFF]/65 border border-[#BFDBFE] p-4 sm:p-5 space-y-1.5">
              <p className="font-display text-sm font-bold text-[#1E3A8A] inline-flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 shrink-0" />
                Contoh Situasi Sehari-hari
              </p>
              <p className="text-xs sm:text-sm text-[#1E3A8A] leading-relaxed">
                {briefing.dailyExample}
              </p>
            </div>
          </div>

          {/* Monster preview + CTA */}
          <div className="pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#0D1B3E] shrink-0">
                <SafeImage
                  src={world.monsterImage}
                  alt={world.monsterName}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Lawan Berikutnya</p>
                <p className="font-display text-sm sm:text-base font-extrabold text-[#0F2557] truncate">
                  {world.monsterName}
                </p>
                <p className="text-xs text-[#475569] truncate">
                  {world.monsterTitle} · Berhadiah {world.badge.name}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartBattle}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#0F2557] via-[#2563EB] to-[#6D28D9] hover:opacity-95 text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-lg transition-all cursor-pointer shrink-0"
            >
              <Swords className="w-5 h-5 shrink-0" />
              <span>MULAI BATTLE</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
