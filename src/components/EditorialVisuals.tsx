import {useState} from 'react';
import type {Coach, DigitalProduct} from '../types';

export function CoachVisual({
  coach,
  className = '',
}: {
  coach: Coach;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  const bgPalette =
    coach.accentVariant === 'crimson'
      ? 'bg-gradient-to-br from-[#FCE7EE] via-[#FFF5F7] to-[#F9D5E0]'
      : coach.accentVariant === 'rose'
        ? 'bg-gradient-to-br from-[#FFF1F4] via-[#FFFFFF] to-[#FBE0E7]'
        : 'bg-gradient-to-br from-[#FDF2F5] via-[#FFF9FA] to-[#F8D8E2]';

  if (coach.portraitUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#FDF2F5] ${className}`}>
        <img
          src={coach.portraitUrl}
          alt={`${coach.name} — ${coach.role}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border-b border-[#F3D5DD] ${bgPalette} ${className}`}
      aria-label={`${coach.name} portrait monogram`}
    >
      <svg
        viewBox="0 0 240 320"
        className="absolute inset-0 h-full w-full opacity-75"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 280 V140 C40 84 76 48 120 48 C164 48 200 84 200 140 V280"
          stroke="#E11D48"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <circle
          cx="120"
          cy="126"
          r="52"
          stroke="#9F1239"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <line
          x1="28"
          y1="264"
          x2="212"
          y2="264"
          stroke="#BE123C"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#BE123C]/25 bg-white/90 shadow-xs">
          <span className="font-serif text-2xl font-medium tracking-tight text-[#9F1239]">
            {coach.monogram}
          </span>
        </div>
        <span className="mt-4 text-xs tracking-wide text-[#7A5560]">
          {coach.city}, {coach.country}
        </span>
      </div>
    </div>
  );
}

export function ProductCoverVisual({
  product,
  className = '',
}: {
  product: DigitalProduct;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (product.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#FDF2F5] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF3F6] via-[#FFFFFF] to-[#FCE4EC] p-6 ${className}`}
    >
      <svg
        viewBox="0 0 320 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {product.coverMotif === 'grid' && (
          <>
            <rect
              x="44"
              y="36"
              width="232"
              height="168"
              rx="4"
              stroke="#BE123C"
              strokeOpacity="0.18"
            />
            <line
              x1="122"
              y1="36"
              x2="122"
              y2="204"
              stroke="#BE123C"
              strokeOpacity="0.15"
            />
            <line
              x1="44"
              y1="104"
              x2="276"
              y2="104"
              stroke="#BE123C"
              strokeOpacity="0.15"
            />
            <circle cx="83" cy="70" r="14" fill="#F43F5E" fillOpacity="0.16" />
          </>
        )}
        {product.coverMotif === 'circle' && (
          <>
            <circle
              cx="160"
              cy="120"
              r="76"
              stroke="#BE123C"
              strokeOpacity="0.2"
            />
            <circle
              cx="160"
              cy="120"
              r="50"
              fill="#FFE4EC"
              fillOpacity="0.7"
              stroke="#E11D48"
              strokeOpacity="0.25"
            />
            <circle cx="160" cy="120" r="16" fill="#BE123C" fillOpacity="0.85" />
          </>
        )}
        {product.coverMotif === 'lines' && (
          <>
            {[0, 1, 2, 3, 4].map((idx) => (
              <rect
                key={idx}
                x={54 + idx * 12}
                y={40 + idx * 8}
                width="172"
                height="136"
                rx="6"
                fill={idx === 4 ? '#FFFFFF' : 'transparent'}
                stroke="#BE123C"
                strokeOpacity={0.14 + idx * 0.06}
              />
            ))}
          </>
        )}
        {product.coverMotif === 'horizon' && (
          <>
            <path
              d="M36 164 C100 112, 220 112, 284 164"
              stroke="#BE123C"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />
            <circle cx="160" cy="96" r="28" fill="#BE123C" fillOpacity="0.14" />
            <line
              x1="36"
              y1="164"
              x2="284"
              y2="164"
              stroke="#BE123C"
              strokeOpacity="0.2"
            />
          </>
        )}
        {(product.coverMotif === 'botanical' || product.coverMotif === 'arch') && (
          <>
            <path
              d="M90 204 V118 C90 74 121 44 160 44 C199 44 230 74 230 118 V204"
              fill="#FFFFFF"
              fillOpacity="0.75"
              stroke="#BE123C"
              strokeOpacity="0.24"
            />
            <path
              d="M160 184 C160 144 182 112 204 94 C180 96 164 118 160 146 C156 118 140 96 116 94 C138 112 160 144 160 184 Z"
              fill="#E11D48"
              fillOpacity="0.22"
            />
          </>
        )}
      </svg>
      <div className="relative z-10 flex items-center justify-between text-xs text-[#881337]">
        <span className="font-medium">{product.format}</span>
        <span className="tabular-nums">${product.price}</span>
      </div>
      <div className="relative z-10 mt-auto">
        <p className="font-serif text-lg leading-snug text-[#1F1115]">
          {product.title}
        </p>
      </div>
    </div>
  );
}
