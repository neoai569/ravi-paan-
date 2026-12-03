import React from 'react';

export function BrandLogo({ lang = 'hi', variant = 'dark', size = 'md' }) {
  const isLightText = variant === 'light';
  const iconSize = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconSize} relative flex items-center justify-center rounded-full border border-[#D4AF37]/60 bg-gradient-to-br from-[#0B2E21] to-[#14533D] shadow-md`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Betel leaf silhouette */}
          <path
            d="M24 7C15 13 10 21 10 29C10 35.5 16 40 24 41C32 40 38 35.5 38 29C38 21 33 13 24 7Z"
            fill="url(#leafGrad)"
            stroke="#E8C96D"
            strokeWidth="1.6"
          />
          {/* Leaf central vein */}
          <path d="M24 10V40" stroke="#F6E5A4" strokeWidth="1.3" strokeLinecap="round" />
          {/* Side veins */}
          <path d="M24 20L17 25" stroke="#E8C96D" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M24 20L31 25" stroke="#E8C96D" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M24 28L16 33" stroke="#E8C96D" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M24 28L32 33" stroke="#E8C96D" strokeWidth="1.1" strokeLinecap="round" />
          {/* Royal tilak / crown dot */}
          <circle cx="24" cy="5.5" r="2" fill="#D4AF37" />
          <defs>
            <linearGradient id="leafGrad" x1="12" y1="10" x2="36" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E7A58" />
              <stop offset="1" stopColor="#09291D" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-xl sm:text-2xl font-bold tracking-wide ${
            isLightText ? 'text-[#FAF6EE]' : 'text-[#071A12]'
          }`}
        >
          {lang === 'hi' ? 'रवि पान बहार' : 'Ravi Paan Bahar'}
        </span>
        <span
          className={`text-[11px] font-medium tracking-wider uppercase ${
            isLightText ? 'text-[#E8C96D]' : 'text-[#14533D]'
          }`}
        >
          {lang === 'hi' ? 'RAVI PAAN BAHAR' : 'रवि पान बहार'}
        </span>
      </div>
    </div>
  );
}
