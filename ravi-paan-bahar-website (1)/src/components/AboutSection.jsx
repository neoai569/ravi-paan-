import React from 'react';
import { Leaf, Award, Sparkles, MapPin } from 'lucide-react';

export function AboutSection({ t }) {
  const icons = [Leaf, Sparkles, Award];

  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#FAF6EE] bg-banarasi-pattern overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#14533D] mb-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span>{t.about.eyebrow}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#071A12] leading-tight mb-6">
            {t.about.title}
          </h2>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B2E21] px-4 py-1.5 text-xs font-semibold text-[#E8C96D] mb-6">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{t.about.badgeYears} • {t.about.badgeLocation}</span>
          </div>
        </div>

        <blockquote className="max-w-3xl mx-auto rounded-2xl border-l-4 border-[#D4AF37] bg-[#F4EDE0] px-6 py-5 text-base sm:text-lg font-semibold text-[#0B2E21] mb-8 shadow-sm text-center">
          “{t.about.lead}”
        </blockquote>

        <div className="max-w-3xl mx-auto space-y-4 text-center mb-12">
          <p className="text-[#0D261C]/85 leading-relaxed text-base sm:text-lg">{t.about.p1}</p>
          <p className="text-[#0D261C]/85 leading-relaxed text-base sm:text-lg">{t.about.p2}</p>
        </div>

        {/* 3 Craft Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {t.about.pillars.map((pillar, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#D4AF37]/30 bg-white/90 p-6 shadow-sm hover:border-[#D4AF37] transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-[#0B2E21] text-[#E8C96D] flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-base text-[#071A12] mb-1.5">{pillar.title}</h3>
                <p className="text-sm text-[#0D261C]/75 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
