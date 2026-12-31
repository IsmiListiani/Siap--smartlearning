import type { CSSProperties } from 'react';
import { Sparkles, Star } from 'lucide-react';

interface SparkleBurstProps {
  className?: string;
}

const SPARKS = [
  { left: '16%', top: '30%', sx: '-22px', sy: '-24px', color: '#FBBF24', kind: 'star', delay: '0ms' },
  { left: '42%', top: '18%', sx: '-4px', sy: '-28px', color: '#38BDF8', kind: 'dot', delay: '40ms' },
  { left: '68%', top: '26%', sx: '18px', sy: '-26px', color: '#10B981', kind: 'spark', delay: '20ms' },
  { left: '86%', top: '42%', sx: '26px', sy: '-14px', color: '#A78BFA', kind: 'star', delay: '60ms' },
  { left: '28%', top: '76%', sx: '-18px', sy: '20px', color: '#38BDF8', kind: 'dot', delay: '50ms' },
  { left: '74%', top: '72%', sx: '20px', sy: '20px', color: '#FBBF24', kind: 'dot', delay: '30ms' },
] as const;

export function SparkleBurst({ className = '' }: SparkleBurstProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-visible z-20 ${className}`}
      aria-hidden="true"
    >
      {SPARKS.map((s, idx) => {
        const style = {
          left: s.left,
          top: s.top,
          animationDelay: s.delay,
          '--sx': s.sx,
          '--sy': s.sy,
          color: s.color,
        } as CSSProperties;

        if (s.kind === 'star') {
          return (
            <Star
              key={idx}
              className="absolute w-4 h-4 fill-current animate-quest-sparkle-pop"
              style={style}
            />
          );
        }
        if (s.kind === 'spark') {
          return (
            <Sparkles
              key={idx}
              className="absolute w-4 h-4 animate-quest-sparkle-pop"
              style={style}
            />
          );
        }
        return (
          <span
            key={idx}
            className="absolute w-2.5 h-2.5 rounded-full animate-quest-sparkle-pop"
            style={{ ...style, backgroundColor: s.color }}
          />
        );
      })}
    </div>
  );
}
