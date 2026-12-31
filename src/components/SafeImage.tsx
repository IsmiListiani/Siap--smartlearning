import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackSrc,
  fallbackLabel,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: SafeImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
      setStage('fallback');
    } else {
      setStage('empty');
    }
  };

  if (stage === 'empty') {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE] text-[#0F2557] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center text-[#2563EB]">
          <BookOpen className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-[#1E3A8A] max-w-[180px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={stage === 'primary' ? src : fallbackSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={imgClassName}
      />
    </div>
  );
}
