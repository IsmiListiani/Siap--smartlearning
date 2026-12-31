import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';

interface StartPageProps {
  onStart: () => void;
}

export function StartPage({ onStart }: StartPageProps) {
  const [leaving, setLeaving] = useState(false);

  const handleStartClick = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      onStart();
    }, 320);
  };

  return (
    <main
      className={`min-h-[100dvh] w-full bg-[#F4F7FC] flex flex-col justify-between transition-all duration-300 pt-safe pb-safe ${
        leaving ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Quiet top bar showing only brand mark */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <BrandMark size={36} />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0F2557] whitespace-nowrap">
            SIAP!
          </span>
        </div>
        <span className="text-xs font-medium text-[#475569] hidden sm:inline whitespace-nowrap">
          Smart Learning for Future
        </span>
      </div>

      {/* Main focused hero — no full learning menu shown yet */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 text-center lg:text-left animate-siap-fade-up min-w-0">
            <h1 className="font-display text-fluid-hero font-extrabold tracking-tight text-[#0F2557]">
              SIAP!
            </h1>
            <p className="mt-2.5 sm:mt-3 font-display text-fluid-subtitle font-semibold text-[#2563EB] text-balance">
              Kenali Diri, Siapkan Masa Depan
            </p>
            <p className="mt-4 sm:mt-5 text-fluid-body text-[#475569] max-w-md mx-auto lg:mx-0">
              Media pembelajaran interaktif untuk membantu remaja memahami kesiapan diri, kesehatan fisik dan mental, kematangan emosional, literasi keuangan, serta komunikasi sehat menuju masa depan yang bertanggung jawab.
            </p>

            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleStartClick}
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0F2557] hover:bg-[#163370] active:scale-[0.98] text-white font-display font-semibold text-base px-8 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/30 cursor-pointer whitespace-nowrap"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div
            className="lg:col-span-7 animate-siap-fade-up min-w-0"
            style={{ animationDelay: '90ms' }}
          >
            <div className="rounded-2xl sm:rounded-3xl bg-white p-2.5 sm:p-4 border border-[#E2E8F0]">
              <SafeImage
                src="/src/assets/images/hero_siap_future_1798642646853.jpg"
                alt="Ilustrasi pelajar Indonesia merencanakan masa depan bersama dengan semangat belajar"
                fallbackLabel="SIAP! – Smart Learning for Future"
                className="w-full aspect-[16/9] rounded-xl sm:rounded-2xl bg-[#DBEAFE]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quiet educational disclaimer */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7 pt-3 text-center lg:text-left">
        <p className="text-xs text-[#64748B] leading-relaxed">
          Media edukasi independen bagi pelajar · Bukan ajakan menikah pada usia sekolah · Disusun dengan merujuk pada sumber tepercaya seperti Siap Nikah, BKKBN, Kemenkes, dan OJK.
        </p>
      </footer>
    </main>
  );
}
