interface BrandMarkProps {
  size?: number;
  variant?: 'color' | 'light';
  className?: string;
}

export function BrandMark({ size = 36, variant = 'color', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`siapGrad-${variant}`} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#2563EB'} />
          <stop offset="100%" stopColor={isLight ? '#E0E7FF' : '#6D28D9'} />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="13"
        fill={isLight ? 'rgba(255,255,255,0.16)' : `url(#siapGrad-${variant})`}
        stroke={isLight ? 'rgba(255,255,255,0.38)' : 'none'}
        strokeWidth="1.5"
      />
      <path
        d="M24 11L34 16V24.5C34 30.8 29.7 35.6 24 37.5C18.3 35.6 14 30.8 14 24.5V16L24 11Z"
        stroke="white"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.12)"
      />
      <path
        d="M20.2 24.5L23 27.3L28.5 21.5"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
