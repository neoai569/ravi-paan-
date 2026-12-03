import React from 'react';
import { Sparkles, CalendarHeart, Crown, ShieldCheck, MessageCircle } from 'lucide-react';

export function WhyChooseUsSection({ t }) {
  const icons = [Crown, CalendarHeart, Sparkles, ShieldCheck, MessageCircle];

  return (
    <section
      id="why-us"
      className="relative py-20 sm:py-24 bg-gradient-to-br from-[#071A12] via-[#0B2E21] to-[#114232] text-[#FAF6EE] overflow-hidden"
    >
      {/* Subtle golden glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E8C96D] mb-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span>{t.whyUs.eyebrow}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF6EE] mb-4">
            {t.whyUs.title}
          </h2>
          <p className="text-[#FAF6EE]/80 text-base sm:text-lg leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {t.whyUs.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-[#D4AF37]/30 bg-[#071A12]/65 backdrop-blur-sm p-6 hover:border-[#E8C96D] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B68E23] text-[#071A12] flex items-center justify-center mb-5 shadow-lg group-hover:scale-105 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#E8C96D] mb-2">{item.title}</h3>
                <p className="text-sm text-[#FAF6EE]/80 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
