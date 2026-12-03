import React from 'react';
import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function MapContactSection({ lang, t }) {
  const address = lang === 'hi' ? BUSINESS_INFO.addressHi : BUSINESS_INFO.addressEn;
  const waHref = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते रवि पान बहार, मुझे पान स्टॉल बुकिंग के बारे में बात करनी है।'
      : 'Hello Ravi Paan Bahar, I would like to connect regarding a paan stall booking.'
  );

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#FAF6EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Google Maps Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#14533D] mb-2">
                <span className="h-px w-8 bg-[#D4AF37]" />
                <span>{t.map.eyebrow}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071A12]">
                {t.map.title}
              </h2>
            </div>

            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-[#D4AF37]/40 shadow-lg bg-[#F4EDE0] flex flex-col justify-between">
              <div className="p-7 sm:p-9 bg-banarasi-pattern flex-1 flex flex-col justify-center">
                <div className="h-14 w-14 rounded-2xl bg-[#0B2E21] border border-[#D4AF37]/50 text-[#E8C96D] flex items-center justify-center mb-5 shadow-md">
                  <MapPin className="h-7 w-7" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#14533D] mb-2">
                  {t.map.addressLabel}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#071A12] leading-snug mb-3">
                  {address}
                </p>
                <p className="text-sm text-[#0D261C]/75 leading-relaxed max-w-xl">{t.map.note}</p>
              </div>
              <div className="p-5 sm:px-9 bg-white border-t border-[#D4AF37]/25 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs sm:text-sm font-medium text-[#0D261C]/75">
                  Pandeypur • Lalpur Road • Varanasi
                </span>
                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B2E21] px-6 py-3 text-sm font-bold text-[#E8C96D] border border-[#D4AF37]/50 hover:bg-[#14533D] transition-colors"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{t.map.directionsBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-3xl bg-gradient-to-br from-[#071A12] via-[#0B2E21] to-[#114232] text-[#FAF6EE] p-7 sm:p-9 border border-[#D4AF37]/40 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E8C96D] mb-2">
                  <span className="h-px w-6 bg-[#D4AF37]" />
                  <span>{t.contact.eyebrow}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF6EE] mb-3">
                  {t.contact.title}
                </h2>
                <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed mb-8">
                  {t.contact.subtitle}
                </p>

                <div className="space-y-5">
                  <div className="rounded-2xl bg-[#071A12]/60 border border-[#D4AF37]/25 p-4 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E8C96D] flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#E8C96D] font-semibold">
                        {t.contact.phoneLabel}
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-xl font-bold text-[#FAF6EE] hover:text-[#E8C96D] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#071A12]/60 border border-[#D4AF37]/25 p-4 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#E8C96D] font-semibold">
                        {t.contact.whatsappLabel}
                      </p>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-bold text-[#FAF6EE] hover:text-[#25D366] transition-colors"
                      >
                        +91 {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#071A12]/60 border border-[#D4AF37]/25 p-4 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E8C96D] flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#E8C96D] font-semibold">
                        {t.contact.addressLabel}
                      </p>
                      <p className="text-sm text-[#FAF6EE]/90 leading-relaxed mt-0.5">{address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-[#D4AF37]/25">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C96D] px-5 py-3.5 text-sm font-bold text-[#071A12] shadow-md hover:brightness-105 transition-all"
                >
                  <Phone className="h-4 w-4" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-md hover:brightness-105 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
