import React from 'react';
import { Phone, MessageCircle, Sparkles, ChevronDown, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function HeroSection({ lang, t }) {
  const whatsappHref = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते रवि पान बहार, मुझे पान स्टॉल बुकिंग के बारे में जानकारी चाहिए।'
      : 'Hello Ravi Paan Bahar, I would like to book a Banarasi paan stall for an upcoming event.'
  );

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-[#071A12]"
    >
      {/* Background Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-paan.jpg"
          alt="Ravi Paan Bahar — Authentic Traditional Banarasi Paan"
          className="h-full w-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A12]/95 via-[#071A12]/80 to-[#0B2E21]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A12] via-transparent to-[#071A12]/40" />
      </div>

      {/* Decorative Golden Corner Frame */}
      <div className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden md:block border border-[#D4AF37]/20 rounded-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Heritage Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0B2E21]/85 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-medium text-[#E8C96D] mb-6 shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FAF6EE] leading-[1.15] tracking-tight mb-5">
            {t.hero.heading}
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#E8C96D] font-medium mb-3 leading-relaxed">
            {t.hero.description}
          </p>

          <p className="text-sm sm:text-base text-[#FAF6EE]/85 max-w-2xl mb-8 leading-relaxed">
            {t.hero.subNote}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-7 py-4 text-base font-bold text-white shadow-xl shadow-[#25D366]/20 hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#D4AF37] bg-[#0B2E21]/80 backdrop-blur-sm px-7 py-4 text-base font-bold text-[#E8C96D] hover:bg-[#D4AF37] hover:text-[#071A12] hover:-translate-y-0.5 transition-all"
            >
              <Phone className="h-5 w-5" />
              <span>
                {t.hero.ctaCall} — {BUSINESS_INFO.phoneDisplay}
              </span>
            </a>
          </div>

          {/* Highlights strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#D4AF37]/25">
            {t.hero.highlights.map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#FAF6EE]/90">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:inline-flex flex-col items-center gap-1 text-xs font-medium text-[#E8C96D]/80 hover:text-[#E8C96D] transition-colors"
      >
        <span>{t.hero.scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
