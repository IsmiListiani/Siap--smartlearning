import { ReactNode, useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Gamepad2,
  HelpCircle,
  Home,
  Menu,
  PlayCircle,
  Star,
  X,
} from 'lucide-react';
import { PageId } from '../types/app';
import { BrandMark } from './BrandMark';

interface AppShellProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  overallPercent: number;
  readModulesCount: number;
  totalModules: number;
  totalPoints: number;
  totalStars: number;
  children: ReactNode;
}

const PRIMARY_NAV: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'materi', label: 'Materi', icon: BookOpen },
  { id: 'video', label: 'Video', icon: PlayCircle },
  { id: 'quiz', label: 'Quiz', icon: Compass },
  { id: 'game', label: 'Game', icon: Gamepad2 },
];

const ALL_NAV: { id: PageId; label: string; icon: typeof Home }[] = [
  ...PRIMARY_NAV,
  { id: 'petunjuk', label: 'Petunjuk', icon: HelpCircle },
];

export function AppShell({
  activePage,
  onNavigate,
  overallPercent,
  readModulesCount,
  totalModules,
  totalPoints,
  totalStars,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleSelectPage = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col lg:flex-row bg-[#F4F7FC] text-[#0F2557]">
      {/* Laptop & Desktop: Proportional Sticky Sidebar (>= 1024px) */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-64 xl:w-[272px] shrink-0 bg-white border-r border-[#E2E8F0] sticky top-0 h-[100dvh] overflow-y-auto px-5 py-6 justify-between gap-6"
        aria-label="Navigasi samping"
      >
        <div className="space-y-8">
          <button
            type="button"
            onClick={() => handleSelectPage('beranda')}
            className="flex items-center gap-3 w-full text-left rounded-xl p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40"
            aria-label="Kembali ke Beranda SIAP!"
          >
            <BrandMark size={38} />
            <div className="min-w-0">
              <span className="block font-display text-xl font-extrabold tracking-tight text-[#0F2557] leading-none">
                SIAP!
              </span>
              <span className="block mt-1 text-[11px] font-medium text-[#64748B] truncate">
                Smart Learning for Future
              </span>
            </div>
          </button>

          <nav className="space-y-1.5" aria-label="Menu pembelajaran">
            {ALL_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
                    isActive
                      ? 'bg-[#E0ECFF] text-[#0F2557]'
                      : 'text-[#475569] hover:bg-[#F4F7FC] hover:text-[#0F2557]'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${
                      isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Compact Progress Card inside Desktop Sidebar */}
        <div className="rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-4 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-[#475569]">Progres Belajar</span>
            <span className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
              {overallPercent}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#DCE6F5] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#6D28D9] transition-all duration-500"
              style={{ width: `${Math.max(overallPercent, 3)}%` }}
            />
          </div>
          <div className="pt-1 flex items-center justify-between text-[11px] font-medium text-[#64748B] tabular-nums">
            <span>{readModulesCount}/{totalModules} modul</span>
            <span>{totalPoints} pt</span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              {totalStars}
            </span>
          </div>
        </div>
      </aside>

      {/* Smartphone & Tablet Header (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] pt-safe">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleSelectPage('beranda')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 rounded-lg"
            aria-label="Kembali ke Beranda SIAP!"
          >
            <BrandMark size={30} />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0F2557]">
              SIAP!
            </span>
          </button>

          {/* Tablet horizontal nav (768px–1023px) */}
          <nav
            className="hidden md:flex items-center gap-5"
            aria-label="Navigasi tablet"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`relative min-h-[44px] px-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 rounded-sm ${
                    isActive
                      ? 'text-[#2563EB]'
                      : 'text-[#475569] hover:text-[#0F2557]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#2563EB]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right controls: Petunjuk button (tablet) + Hamburger menu (mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectPage('petunjuk')}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
                activePage === 'petunjuk'
                  ? 'bg-[#0F2557] text-white'
                  : 'bg-[#E0ECFF] text-[#0F2557] hover:bg-[#DBEAFE]'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Petunjuk</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F7FC] border border-[#E2E8F0] text-[#0F2557] hover:bg-[#E0ECFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu Drawer (< 768px) */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi SIAP!"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-[min(82vw,300px)] h-full bg-white flex flex-col justify-between p-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <BrandMark size={32} />
                  <span className="font-display text-lg font-extrabold text-[#0F2557]">
                    SIAP!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F7FC] text-[#0F2557] cursor-pointer"
                  aria-label="Tutup menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {ALL_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectPage(item.id)}
                      className={`w-full min-h-[46px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#E0ECFF] text-[#0F2557]'
                          : 'text-[#475569] hover:bg-[#F4F7FC]'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-4 space-y-2.5 mt-6">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#475569]">Progres Belajar</span>
                <span className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                  {overallPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#DCE6F5] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#6D28D9]"
                  style={{ width: `${Math.max(overallPercent, 3)}%` }}
                />
              </div>
              <p className="text-[11px] text-[#64748B] tabular-nums">
                {readModulesCount}/{totalModules} modul · {totalPoints} poin · {totalStars} bintang
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area (bounded width for 1440px–1920px comfort) */}
      <div className="flex-1 min-w-0 flex flex-col">
        <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-5 sm:pt-7 pb-[calc(env(safe-area-inset-bottom)+5.25rem)] md:pb-12">
          {children}
        </main>

        {/* Subtle footer on tablet & desktop */}
        <footer className="hidden md:block border-t border-[#E2E8F0] bg-white/70">
          <div className="max-w-[1160px] mx-auto px-6 lg:px-8 xl:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
            <span>
              SIAP! – Smart Learning for Future · Media edukasi independen berbasis referensi tepercaya.
            </span>
            <span>
              Referensi utama: siapnikah.org · BKKBN · Kemenkes RI · OJK
            </span>
          </div>
        </footer>
      </div>

      {/* Compact mobile bottom navigation bar (< 768px) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="h-[60px] grid grid-cols-5 items-center px-1">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-[11px] font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                }`}
              >
                <Icon
                  className={`w-[19px] h-[19px] ${
                    isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                  }`}
                />
                <span className="whitespace-nowrap leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
