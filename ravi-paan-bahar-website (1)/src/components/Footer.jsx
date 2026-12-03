import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function Footer({ lang, t }) {
  const address = lang === 'hi' ? BUSINESS_INFO.addressHi : BUSINESS_INFO.addressEn;
  const waHref = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते रवि पान बहार, मुझे पान स्टॉल सेवा के बारे में जानकारी चाहिए।'
      : 'Hello Ravi Paan Bahar, I would like to inquire about your Banarasi paan stall services.'
  );

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#booking', label: t.nav.booking },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#071A12] text-[#FAF6EE] border-t border-[#D4AF37]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo lang={lang} variant="light" size="lg" />
            <p className="text-sm text-[#FAF6EE]/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B2E21] px-4 py-1.5 text-xs font-semibold text-[#E8C96D]">
              <span>रवि पान बहार • RAVI PAAN BAHAR</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#E8C96D] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FAF6EE]/80 hover:text-[#E8C96D] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#E8C96D] mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
              {t.services.items.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#E8C96D] transition-colors">
                    {service.titlePrimary}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#E8C96D] mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6EE]/85">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E8C96D] transition-colors font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#25D366] transition-colors font-semibold"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp: +91 {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[#FAF6EE]/80">{address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/65">
          <p>{t.footer.copyright}</p>
          <p>Pandeypur, Lalpur Road, Varanasi</p>
        </div>
      </div>
    </footer>
  );
}
