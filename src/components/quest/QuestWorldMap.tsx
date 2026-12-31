import {
  Award,
  Coins,
  Compass,
  Crown,
  Layers,
  Lock,
  PiggyBank,
  Play,
  Sparkles,
  Star,
  Swords,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  ALL_QUEST_BADGES,
  QUEST_ASSETS,
  QUEST_WORLDS,
  QuestWorld,
} from '../../data/quest';
import { SafeImage } from '../SafeImage';

export type MiniMissionId = 'knowledge' | 'decision' | 'memory' | 'financial';

interface QuestWorldMapProps {
  playerName: string;
  questExp: number;
  questCoins: number;
  questBadges: string[];
  questMissionsDone: string[];
  levelStars: Record<number, number>;
  levelScores: Record<number, number>;
  muted: boolean;
  onToggleMute: () => void;
  onSelectWorld: (world: QuestWorld) => void;
  onSelectMission: (missionId: MiniMissionId) => void;
  onReplayIntro: () => void;
}

const MINI_MISSIONS: {
  id: MiniMissionId;
  title: string;
  tag: string;
  description: string;
  rewardText: string;
  icon: typeof Zap;
  accent: string;
}[] = [
  {
    id: 'knowledge',
    title: 'Knowledge Challenge',
    tag: 'Misi A · Kuis Kilat',
    description: 'Jawab 5 pertanyaan cepat untuk meraih combo bonus EXP dan koin.',
    rewardText: '+80 EXP · +60 Koin',
    icon: Zap,
    accent: '#38BDF8',
  },
  {
    id: 'decision',
    title: 'Decision Mission',
    tag: 'Misi B · Dilema Harian',
    description: 'Pilih tindakan paling bijak pada 4 situasi nyata kehidupan remaja.',
    rewardText: '+90 EXP · +70 Koin',
    icon: Compass,
    accent: '#A78BFA',
  },
  {
    id: 'memory',
    title: 'Memory Challenge',
    tag: 'Misi C · Pasangkan Istilah',
    description: 'Cocokkan 6 istilah penting SIAP! dengan pengertian yang tepat.',
    rewardText: '+100 EXP · +80 Koin',
    icon: Layers,
    accent: '#2DD4BF',
  },
  {
    id: 'financial',
    title: 'Financial Challenge',
    tag: 'Misi D · Simulasi Anggaran',
    description: 'Atur alokasi uang saku mingguan sesuai prinsip literasi keuangan.',
    rewardText: '+110 EXP · +100 Koin',
    icon: PiggyBank,
    accent: '#FBBF24',
  },
];

export function QuestWorldMap({
  playerName,
  questExp,
  questCoins,
  questBadges,
  questMissionsDone,
  levelStars,
  levelScores,
  muted,
  onToggleMute,
  onSelectWorld,
  onSelectMission,
  onReplayIntro,
}: QuestWorldMapProps) {
  const playerLevel = Math.floor(questExp / 250) + 1;
  const expInLevel = questExp % 250;
  const expPercent = Math.round((expInLevel / 250) * 100);
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0);
  const maxStars = QUEST_WORLDS.length * 3;
  const totalScore = Object.values(levelScores).reduce((a, b) => a + b, 0);

  const isWorldUnlocked = (worldNum: number) =>
    worldNum === 1 || (levelStars[worldNum - 1] ?? 0) > 0;

  return (
    <div className="space-y-6 animate-siap-fade-up">
      {/* Dark Futuristic RPG Player HUD */}
      <section className="rounded-3xl bg-gradient-to-br from-[#091533] via-[#0F2557] to-[#1E1B4B] border border-cyan-400/20 text-white p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-cyan-400/60 bg-[#0D1B3E] shrink-0">
              <SafeImage
                src={QUEST_ASSETS.adventurer}
                alt={`Avatar petualang ${playerName}`}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-cyan-300">
                  LVL {playerLevel}
                </span>
                <span className="text-white/30">·</span>
                <span className="font-display text-base sm:text-lg font-extrabold truncate">
                  {playerName}
                </span>
              </div>
              <p className="text-xs text-blue-200 truncate">
                SIAP! FUTURE QUEST – The Journey of Life
              </p>
              {/* EXP Bar */}
              <div className="mt-2 flex items-center gap-2.5 max-w-xs">
                <div className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-500"
                    style={{ width: `${Math.max(expPercent, 4)}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-cyan-200 tabular-nums shrink-0">
                  {expInLevel}/250 EXP
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-1.5 text-sm font-mono font-semibold text-amber-300 tabular-nums">
              <Coins className="w-4 h-4 shrink-0" />
              <span>{questCoins}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-mono font-semibold text-yellow-200 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>
                {totalStars}/{maxStars}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-mono font-semibold text-cyan-200 tabular-nums">
              {totalScore} pt
            </div>
            <div className="flex items-center gap-2 ml-auto sm:ml-0">
              <button
                type="button"
                onClick={onReplayIntro}
                className="min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-blue-100 cursor-pointer whitespace-nowrap"
              >
                Portal
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center cursor-pointer"
                aria-label={muted ? 'Aktifkan suara game' : 'Matikan suara game'}
              >
                {muted ? (
                  <VolumeX className="w-4 h-4 text-slate-300" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cyan-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Badge ribbon */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="text-xs font-semibold text-blue-200 mr-1 inline-flex items-center gap-1.5">
            <Award className="w-4 h-4 text-violet-300" />
            Badge ({questBadges.length}/{ALL_QUEST_BADGES.length}):
          </span>
          {ALL_QUEST_BADGES.map((badge) => {
            const owned = questBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                title={badge.description}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-semibold transition-all ${
                  owned
                    ? 'bg-white/12 border-cyan-300/40 text-white'
                    : 'bg-white/5 border-white/10 text-white/40'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: owned ? badge.color : '#64748B' }}
                />
                <span className="whitespace-nowrap">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Peta 5 Dunia Petualangan */}
      <section className="rounded-3xl bg-[#0B1736] border border-cyan-400/20 p-4 sm:p-6 space-y-5 text-white overflow-hidden">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              Peta Dunia Petualangan
            </p>
            <h2 className="mt-1 font-display text-fluid-title font-extrabold text-white">
              Pilih Dunia & Hadapi Penjaganya
            </h2>
          </div>
          <p className="text-xs text-blue-200">
            Selesaikan dunia secara berurutan untuk membuka Final Boss.
          </p>
        </div>

        {/* Visual Interactive SVG Floating Island Map on xl+ */}
        <div className="relative w-full aspect-[16/6.5] min-h-[240px] rounded-2xl overflow-hidden border border-white/10 hidden xl:block bg-[#091533]">
          <SafeImage
            src={QUEST_ASSETS.portalHero}
            alt="Peta lima dunia SIAP! Future Quest"
            className="w-full h-full opacity-35"
            imgClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#091533]/40 to-[#091533]/85" />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M11,70 C20,66 22,38 30,34 C40,30 40,68 50,68 C60,68 60,34 70,34 C79,34 81,58 89,62"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.6"
              strokeWidth="1.8"
              strokeDasharray="3 2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {QUEST_WORLDS.map((w) => {
            const unlocked = isWorldUnlocked(w.world);
            const stars = levelStars[w.world] ?? 0;
            return (
              <button
                key={w.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectWorld(w)}
                style={{ left: `${w.mapX}%`, top: `${w.mapY}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 transition-transform duration-200 ${
                  unlocked
                    ? 'cursor-pointer hover:scale-105'
                    : 'cursor-not-allowed opacity-65'
                }`}
              >
                <div
                  className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 bg-[#0D1B3E] shadow-lg"
                  style={{ borderColor: unlocked ? w.accent : '#475569' }}
                >
                  <SafeImage
                    src={w.monsterImage}
                    alt={w.monsterName}
                    className={`w-full h-full ${unlocked ? '' : 'grayscale opacity-50'}`}
                    imgClassName="w-full h-full object-cover"
                  />
                  {!unlocked && (
                    <div className="absolute inset-0 bg-[#091533]/65 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-slate-300" />
                    </div>
                  )}
                </div>
                <div className="bg-[#091533]/92 border border-white/15 rounded-xl px-2.5 py-1 text-center max-w-[144px]">
                  <p className="text-[10px] font-mono font-semibold" style={{ color: unlocked ? w.accent : '#94A3B8' }}>
                    {w.code}
                  </p>
                  <p className="text-[11px] font-bold text-white leading-tight">
                    {w.title}
                  </p>
                  <div className="flex items-center justify-center gap-0.5 mt-0.5">
                    {[1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Responsive 5 World Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4">
          {QUEST_WORLDS.map((w) => {
            const unlocked = isWorldUnlocked(w.world);
            const stars = levelStars[w.world] ?? 0;
            const score = levelScores[w.world] ?? 0;
            const cleared = stars > 0;
            return (
              <button
                key={w.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectWorld(w)}
                className={`group text-left rounded-2xl border p-3.5 flex flex-col justify-between gap-3.5 transition-all duration-200 ${
                  unlocked
                    ? `bg-[#10224D]/90 border-white/15 hover:border-cyan-400/70 hover:-translate-y-0.5 cursor-pointer ${w.isFinalBoss ? 'ring-1 ring-pink-400/40' : ''}`
                    : 'bg-[#0C1A3D]/60 border-white/10 opacity-65 cursor-not-allowed'
                }`}
              >
                <div className="space-y-3">
                  <div className="relative aspect-square w-full max-w-[140px] mx-auto rounded-xl overflow-hidden border border-white/15 bg-[#0D1B3E]">
                    <SafeImage
                      src={w.monsterImage}
                      alt={w.monsterName}
                      className={`w-full h-full ${unlocked ? 'group-hover:scale-105 transition-transform duration-300' : 'grayscale opacity-55'}`}
                      imgClassName="w-full h-full object-cover"
                    />
                    {!unlocked && (
                      <div className="absolute inset-0 bg-[#091533]/65 flex flex-col items-center justify-center gap-1">
                        <Lock className="w-6 h-6 text-slate-300" />
                        <span className="text-[10px] font-semibold text-slate-200">
                          Terkunci
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{ color: unlocked ? w.accent : '#94A3B8' }}
                      >
                        {w.isFinalBoss ? (
                          <span className="inline-flex items-center gap-1">
                            <Crown className="w-3.5 h-3.5" /> BOSS
                          </span>
                        ) : (
                          w.code
                        )}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-extrabold text-white leading-snug">
                      {w.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-blue-200/85 line-clamp-2">
                      Lawan: {w.monsterName}
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-semibold">
                  {unlocked ? (
                    <>
                      <span
                        className="inline-flex items-center gap-1"
                        style={{ color: w.accent }}
                      >
                        {cleared ? (
                          <Play className="w-3.5 h-3.5" />
                        ) : (
                          <Swords className="w-3.5 h-3.5" />
                        )}
                        {cleared ? 'Ulangi' : 'Masuk'}
                      </span>
                      <span className="font-mono text-[11px] text-blue-200 tabular-nums">
                        {score > 0 ? `${score} pt` : `HP ${w.monsterMaxHp}`}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] text-slate-400">
                      Buka usai World {w.world - 1}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bonus Mini-Missions Deck */}
      <section className="rounded-3xl bg-white border border-[#E2E8F0] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Misi Tambahan · Bonus EXP & Koin
            </p>
            <h2 className="mt-1 font-display text-fluid-section font-extrabold text-[#0F2557]">
              Tantangan Spesial Penjelajah
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
            {questMissionsDone.length}/{MINI_MISSIONS.length} selesai
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4">
          {MINI_MISSIONS.map((m) => {
            const Icon = m.icon;
            const done = questMissionsDone.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMission(m.id)}
                className="group text-left rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/60 p-4 flex flex-col justify-between gap-4 transition-all cursor-pointer min-w-0"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-[#0F2557]"
                      style={{ backgroundColor: `${m.accent}26`, color: '#0F2557' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: m.accent === '#FBBF24' ? '#B45309' : m.accent === '#2DD4BF' ? '#0F766E' : m.accent === '#A78BFA' ? '#6D28D9' : '#0284C7' }} />
                    </div>
                    {done && (
                      <span className="text-[11px] font-semibold text-emerald-700">
                        Selesai
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#64748B]">
                      {m.tag}
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-[11px] font-semibold text-[#2563EB]">
                  <span className="tabular-nums">{m.rewardText}</span>
                  <span>Main</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
