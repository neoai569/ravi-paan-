import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export function ServicesSection({ t }) {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F4EDE0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#14533D] mb-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span>{t.services.eyebrow}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071A12] mb-4">
            {t.services.title}
          </h2>
          <p className="text-[#0D261C]/80 text-base sm:text-lg leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* 5 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {t.services.items.map((service, index) => {
            const isFeatured = index === 0;
            return (
              <article
                key={service.id}
                className={`group flex flex-col rounded-3xl overflow-hidden bg-white border border-[#D4AF37]/30 shadow-md hover:shadow-2xl hover:border-[#D4AF37] transition-all duration-300 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative h-60 overflow-hidden bg-[#071A12]">
                  <img
                    src={service.image}
                    alt={`${service.titlePrimary} — ${service.titleSecondary}`}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A12]/80 via-[#071A12]/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="inline-block rounded-full bg-[#071A12]/85 backdrop-blur-sm border border-[#D4AF37]/50 px-3 py-1 text-[11px] font-semibold text-[#E8C96D]">
                      {service.titleSecondary}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-[#071A12] mb-2">
                    {service.titlePrimary}
                  </h3>
                  <p className="text-sm text-[#0D261C]/80 leading-relaxed flex-1 mb-6">
                    {service.description}
                  </p>

                  <a
                    href={buildWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2E21] px-4 py-3 text-sm font-semibold text-[#FAF6EE] hover:bg-[#14533D] border border-[#D4AF37]/40 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>{t.services.bookButton}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8C96D]" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
