import { useEffect, useState } from 'react';
import {
  BookOpen,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { QUEST_ASSETS } from '../../data/quest';
import { SafeImage } from '../SafeImage';

interface QuestPortalIntroProps {
  playerName: string;
  playerLevel: number;
  muted: boolean;
  onToggleMute: () => void;
  onEnterQuest: () => void;
}

const PARTICLES = [
  { left: '12%', top: '20%', size: 'w-1.5 h-1.5', delay: '0s' },
  { left: '24%', top: '76%', size: 'w-2 h-2', delay: '0.7s' },
  { left: '42%', top: '14%', size: 'w-1 h-1', delay: '1.2s' },
  { left: '68%', top: '22%', size: 'w-2 h-2', delay: '0.4s' },
  { left: '84%', top: '65%', size: 'w-1.5 h-1.5', delay: '1.5s' },
  { left: '91%', top: '28%', size: 'w-1 h-1', delay: '0.9s' },
  { left: '54%', top: '84%', size: 'w-1.5 h-1.5', delay: '0.2s' },
  { left: '8%', top: '52%', size: 'w-1 h-1', delay: '1.8s' },
];

export function QuestPortalIntro({
  playerName,
  playerLevel,
  muted,
  onToggleMute,
  onEnterQuest,
}: QuestPortalIntroProps) {
  const [warping, setWarping] = useState(false);

  useEffect(() => {
    if (!warping) return;
    const timer = window.setTimeout(() => {
      onEnterQuest();
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [warping, onEnterQuest]);

  const handleStart = () => {
    if (warping) return;
    setWarping(true);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#091533] border border-cyan-400/25 text-white min-h-[520px] flex flex-col justify-between animate-siap-fade-up">
      {/* Backdrop key art */}
      <div className="absolute inset-0">
        <SafeImage
          src={QUEST_ASSETS.portalHero}
          alt="Ilustrasi portal dimensi SIAP! Future Quest dengan 5 pulau langit"
          className="w-full h-full opacity-45"
          imgClassName="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091533] via-[#091533]/70 to-[#091533]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091533]/95 via-[#091533]/55 to-[#1E1B4B]/60" />
      </div>

      {/* Subtle twinkling neon particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`absolute rounded-full bg-cyan-300/80 animate-quest-twinkle ${p.size}`}
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>

      {/* Full-panel Portal Warp Transition */}
      {warping && (
        <div
          className="fixed inset-0 z-50 bg-[#060E24]/95 flex flex-col items-center justify-center gap-6 overflow-hidden"
          aria-live="polite"
        >
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-full border-4 border-cyan-400/80 shadow-[0_0_80px_rgba(34,211,238,0.65)] animate-quest-portal-warp" />
            <div
              className="absolute inset-8 rounded-full border-4 border-violet-400/80 shadow-[0_0_60px_rgba(167,139,250,0.65)] animate-quest-portal-warp"
              style={{ animationDelay: '120ms' }}
            />
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-500 opacity-90 blur-md animate-pulse" />
          </div>
          <p className="font-display text-lg sm:text-xl font-bold tracking-wide text-cyan-200 animate-pulse text-center px-4">
            Membuka Portal Dunia Masa Depan...
          </p>
        </div>
      )}

      {/* Top utility row */}
      <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Mode Petualangan RPG</span>
        </div>
        <button
          type="button"
          onClick={onToggleMute}
          className="min-h-[40px] px-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
          aria-label={muted ? 'Aktifkan suara game' : 'Matikan suara game'}
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-slate-300" />
              <span className="hidden sm:inline">Suara Mati</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-cyan-300" />
              <span className="hidden sm:inline">Suara Aktif</span>
            </>
          )}
        </button>
      </div>

      {/* Main content */}
      <div className="relative z-10 px-5 sm:px-8 lg:px-10 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5 min-w-0">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-violet-300 tracking-wide">
              Selamat datang, {playerName} · Level {playerLevel}
            </p>
            <h1 className="font-display text-fluid-display font-extrabold tracking-tight text-white">
              SIAP! FUTURE QUEST
            </h1>
            <p className="font-display text-base sm:text-lg font-semibold text-cyan-300">
              The Journey of Life
            </p>
            <p className="text-sm sm:text-[15px] text-blue-100/90 leading-relaxed max-w-xl">
              Masuki 5 dunia masa depan, pelajari bekal kesiapan diri dari modul SIAP!, kalahkan monster penjaga lewat jawaban tepat, kumpulkan EXP, koin, bintang, dan raih seluruh badge petualangan!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStart}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 hover:from-cyan-400 hover:via-blue-400 hover:to-violet-500 text-white font-display font-bold text-sm sm:text-base tracking-wide inline-flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(34,211,238,0.4)] transition-all cursor-pointer"
            >
              <Swords className="w-5 h-5 shrink-0" />
              <span>MULAI PETUALANGAN</span>
            </button>
          </div>
        </div>

        {/* Hero showcase */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-44 h-44 sm:w-56 sm:h-56">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400/40 via-blue-500/20 to-violet-500/40 blur-lg" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-cyan-300/60 bg-[#0D1B3E] shadow-[0_0_36px_rgba(56,189,248,0.3)] animate-siap-float">
              <SafeImage
                src={QUEST_ASSETS.adventurer}
                alt="Karakter utama petualang SIAP! Future Quest"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-xs font-semibold text-cyan-200 tracking-wide">
            Penjelajah Masa Depan · {playerName}
          </p>
        </div>
      </div>

      {/* How-to-play strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#060E24]/65 px-5 sm:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-blue-100/90">
        <div className="flex items-start gap-2.5 min-w-0">
          <BookOpen className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">1. Pelajari:</strong> Baca bekal materi singkat sebelum melawan monster tiap dunia.
          </span>
        </div>
        <div className="flex items-start gap-2.5 min-w-0">
          <Shield className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">2. Bertarung:</strong> Jawab benar untuk menyerang HP monster; salah mengurangi HP pemain.
          </span>
        </div>
        <div className="flex items-start gap-2.5 min-w-0">
          <Trophy className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">3. Raih Hadiah:</strong> Kumpulkan EXP, koin, bintang, badge, dan buka dunia berikutnya.
          </span>
        </div>
      </div>
    </div>
  );
}
