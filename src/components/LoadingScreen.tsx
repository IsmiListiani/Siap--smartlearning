import { useEffect } from 'react';
import { BrandMark } from './BrandMark';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center min-h-[100dvh] bg-gradient-to-br from-[#0F2557] via-[#1D4ED8] to-[#5B21B6] text-white overflow-hidden px-5 py-6">
      {/* Subtle geometric tech rings sized fluidly for any screen */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[min(86vw,460px)] h-[min(86vw,460px)] max-h-[82dvh] max-w-[82dvh] rounded-full border border-white/10 animate-siap-spin-slow">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-200/80 -mt-1.5 mx-auto" />
        </div>
        <div className="absolute w-[min(64vw,330px)] h-[min(64vw,330px)] max-h-[60dvh] max-w-[60dvh] rounded-full border border-dashed border-white/15 animate-siap-spin-reverse" />
      </div>

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-purple-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-sky-300/20 blur-3xl" />

      {/* Center brand */}
      <div className="relative z-10 flex flex-col items-center text-center animate-siap-pop max-w-full">
        <div className="mb-4 sm:mb-5 p-2 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 animate-siap-float">
          <BrandMark size={64} variant="light" />
        </div>

        <h1 className="font-display text-fluid-hero font-extrabold tracking-tight text-white">
          SIAP!
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-blue-100 font-medium tracking-wide">
          Smart Learning for Future
        </p>

        {/* Loading bar */}
        <div className="mt-7 sm:mt-10 w-[min(72vw,260px)]">
          <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-200 via-white to-violet-200 animate-siap-progress" />
          </div>
          <p className="mt-3 text-xs text-blue-100/90 font-medium">
            Menyiapkan ruang belajar interaktif…
          </p>
        </div>
      </div>
    </div>
  );
}
