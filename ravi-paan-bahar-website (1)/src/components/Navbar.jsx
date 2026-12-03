import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/business';

export function Navbar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#booking', label: t.nav.booking },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A12]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/25 py-2.5'
          : 'bg-gradient-to-b from-[#071A12]/90 via-[#071A12]/65 to-transparent py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" aria-label="Ravi Paan Bahar Home" className="shrink-0">
            <BrandLogo lang={lang} variant="light" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#FAF6EE]/90 hover:text-[#E8C96D] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right controls: Language Switcher + Call CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Bilingual Switcher: हिन्दी | English */}
            <div
              className="inline-flex items-center rounded-full border border-[#D4AF37]/50 bg-[#0B2E21]/90 p-0.5 shadow-inner"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C96D] text-[#071A12] shadow-sm'
                    : 'text-[#FAF6EE]/80 hover:text-[#FAF6EE]'
                }`}
                aria-pressed={lang === 'hi'}
              >
                हिन्दी
              </button>
              <span className="text-[#D4AF37]/40 text-xs select-none px-0.5">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C96D] text-[#071A12] shadow-sm'
                    : 'text-[#FAF6EE]/80 hover:text-[#FAF6EE]'
                }`}
                aria-pressed={lang === 'en'}
              >
                English
              </button>
            </div>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C96D] px-4 py-2 text-xs sm:text-sm font-bold text-[#071A12] shadow-md hover:brightness-105 transition-all"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{t.nav.callNow}</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0B2E21]/80 p-2 text-[#FAF6EE] hover:text-[#E8C96D] cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 rounded-2xl border border-[#D4AF37]/30 bg-[#071A12]/98 p-4 shadow-2xl">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#114232] hover:text-[#E8C96D] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 mt-2 border-t border-[#D4AF37]/20 flex gap-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={handleNavClick}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96D] px-4 py-2.5 text-sm font-bold text-[#071A12]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
