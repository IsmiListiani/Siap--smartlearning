import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Gamepad2,
  HelpCircle,
  Pencil,
  PlayCircle,
  Star,
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/modules';
import { PageId, UserProgress } from '../types/app';
import { SafeImage } from './SafeImage';

interface DashboardViewProps {
  progress: UserProgress;
  stats: {
    totalModules: number;
    readModulesCount: number;
    totalVideos: number;
    watchedVideosCount: number;
    totalLevels: number;
    completedLevels: number;
    maxStars: number;
    overallPercent: number;
  };
  onNavigate: (page: PageId) => void;
  onOpenModule: (moduleId: string) => void;
  onUpdateName: (name: string) => void;
}

export function DashboardView({
  progress,
  stats,
  onNavigate,
  onOpenModule,
  onUpdateName,
}: DashboardViewProps) {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.playerName);

  // Determine the module to resume
  const resumeModule =
    LEARNING_MODULES.find((m) => m.id === progress.lastModuleId) ||
    LEARNING_MODULES.find((m) => !progress.readModules.includes(m.id)) ||
    LEARNING_MODULES[0];

  const isResumeCompleted = progress.readModules.includes(resumeModule.id);

  const handleSaveName = () => {
    onUpdateName(draftName);
    setEditingName(false);
  };

  const menuCards = [
    {
      id: 'materi' as PageId,
      title: 'Materi',
      description: '5 modul terstruktur dari kesiapan diri, kesehatan, emosi, finansial, hingga parenting.',
      meta: `${stats.readModulesCount}/${stats.totalModules} modul selesai`,
      icon: BookOpen,
      iconBg: 'bg-[#E0ECFF]',
      iconColor: 'text-[#2563EB]',
    },
    {
      id: 'video' as PageId,
      title: 'Video',
      description: 'Tonton video edukasi pilihan berbahasa Indonesia dari BKKBN, Kemenkes, dan kreator tepercaya.',
      meta: `${stats.watchedVideosCount}/${stats.totalVideos} video ditonton`,
      icon: PlayCircle,
      iconBg: 'bg-[#E0F2FE]',
      iconColor: 'text-[#0284C7]',
    },
    {
      id: 'quiz' as PageId,
      title: 'Quiz',
      description: 'Uji pemahamanmu melalui 25 soal acak pilihan ganda lengkap dengan pembahasan langsung.',
      meta:
        progress.quizBestScore !== null
          ? `Skor terbaik ${progress.quizBestScore}`
          : 'Belum dicoba',
      icon: Compass,
      iconBg: 'bg-[#EDE9FE]',
      iconColor: 'text-[#6D28D9]',
    },
    {
      id: 'game' as PageId,
      title: 'Game',
      description: 'Jelajahi petualangan Family Future Adventure lintas 5 level tantangan interaktif.',
      meta: `${progress.totalStars}/${stats.maxStars} bintang`,
      icon: Gamepad2,
      iconBg: 'bg-[#E0E7FF]',
      iconColor: 'text-[#1D4ED8]',
    },
  ];

  return (
    <div className="space-y-8 animate-siap-fade-up">
      {/* Greeting & progress overview */}
      <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F2557] via-[#163370] to-[#3B28A8] text-white p-5 sm:p-7 lg:p-9">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-center">
          <div className="xl:col-span-7 space-y-3.5 sm:space-y-4 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm text-blue-100">
              {!editingName ? (
                <>
                  <span className="min-w-0 break-words">
                    Halo, <strong className="font-semibold text-white">{progress.playerName}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(progress.playerName);
                      setEditingName(true);
                    }}
                    className="inline-flex items-center gap-1 min-h-[36px] px-2 -my-1.5 rounded-lg text-xs text-blue-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Ubah nama sapaan"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Ubah nama</span>
                  </button>
                </>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSaveName();
                  }}
                  className="flex flex-wrap items-center gap-2 w-full sm:w-auto"
                >
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Nama kamu"
                    maxLength={28}
                    autoFocus
                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/15 border border-white/30 text-white placeholder:text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 flex-1 sm:flex-none sm:w-48 min-w-[140px]"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white text-[#0F2557] text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Simpan
                  </button>
                </form>
              )}
            </div>

            <h1 className="font-display text-fluid-display font-extrabold tracking-tight text-balance">
              Selamat Datang di SIAP!
            </h1>
            <p className="text-fluid-body text-blue-100/95 max-w-xl">
              Di sini kamu mempelajari bekal pengetahuan kehidupan berkeluarga, kesehatan diri, kematangan emosi, literasi keuangan, dan komunikasi sehat untuk merancang masa depan yang bijak—bukan ajakan menikah di usia sekolah.
            </p>
          </div>

          {/* Progress summary panel */}
          <div className="xl:col-span-5 bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-6 backdrop-blur-sm min-w-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs sm:text-sm font-medium text-blue-100 min-w-0">
                Progres Belajar Keseluruhan
              </span>
              <span className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums shrink-0">
                {stats.overallPercent}%
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#93C5FD] to-[#C4B5FD] transition-all duration-500"
                style={{ width: `${Math.max(stats.overallPercent, 3)}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-white/15">
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs text-blue-200 truncate">Materi</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold tabular-nums">
                  {stats.readModulesCount}/{stats.totalModules}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs text-blue-200 truncate">Total Poin</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold tabular-nums">
                  {progress.totalPoints}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs text-blue-200 truncate">Bintang</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold tabular-nums inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 fill-amber-300 shrink-0" />
                  {progress.totalStars}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lanjutkan Pembelajaran */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-fluid-section font-bold text-[#0F2557]">
            Lanjutkan Pembelajaran
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] min-h-[36px] inline-flex items-center cursor-pointer whitespace-nowrap"
          >
            Lihat semua modul
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenModule(resumeModule.id)}
          className="w-full text-left rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#BFDBFE] p-3.5 sm:p-5 transition-all duration-200 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center group cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/20"
        >
          <div className="md:col-span-5 xl:col-span-4 min-w-0">
            <SafeImage
              src={resumeModule.image}
              alt={resumeModule.imageAlt}
              fallbackLabel={resumeModule.title}
              className="w-full aspect-[16/9] rounded-xl bg-[#DBEAFE]"
            />
          </div>
          <div className="md:col-span-7 xl:col-span-8 flex flex-col justify-between gap-3 min-w-0">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                <span>Modul {resumeModule.number}</span>
                <span aria-hidden="true">·</span>
                <span>{resumeModule.estimatedRead}</span>
                <span aria-hidden="true">·</span>
                <span>{isResumeCompleted ? 'Sudah dibaca' : 'Belum selesai'}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                {resumeModule.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                {resumeModule.description}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB]">
              <span>{isResumeCompleted ? 'Baca ulang modul' : 'Lanjutkan membaca'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </div>
        </button>
      </section>

      {/* Main 4 learning menu cards — 1 col mobile, 2 col tablet/laptop, 4 col wide desktop */}
      <section className="space-y-4">
        <h2 className="font-display text-fluid-section font-bold text-[#0F2557]">
          Menu Pembelajaran
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {menuCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#93C5FD] p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/20"
              >
                <div className="min-w-0">
                  <div className={`w-11 h-11 rounded-xl ${card.iconBg} ${card.iconColor} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-xs font-medium text-[#64748B]">
                  <span className="tabular-nums truncate">{card.meta}</span>
                  <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Guide shortcut */}
      <section>
        <button
          type="button"
          onClick={() => onNavigate('petunjuk')}
          className="w-full min-w-0 text-left rounded-2xl bg-[#E0ECFF]/70 border border-[#BFDBFE] hover:bg-[#DBEAFE] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors cursor-pointer"
        >
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white text-[#2563EB] flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-[#0F2557]">
                Petunjuk Aplikasi
              </h3>
              <p className="mt-1 text-sm text-[#334155]">
                Pelajari alur menggunakan Materi, Video, Quiz, Game, serta cara progres belajarmu tersimpan di perangkat ini.
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#0F2557] shrink-0" />
        </button>
      </section>
    </div>
  );
}
