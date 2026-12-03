import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { BookingSection } from './components/BookingSection';
import { MapContactSection } from './components/MapContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const STORAGE_KEY = 'ravi_paan_bahar_lang';

export function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' || saved === 'hi' ? saved : 'hi';
    } catch {
      return 'hi';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#0D261C]">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="flex-1">
        <HeroSection lang={lang} t={t} />
        <AboutSection t={t} />
        <ServicesSection t={t} />
        <GallerySection t={t} />
        <WhyChooseUsSection t={t} />
        <BookingSection lang={lang} t={t} />
        <MapContactSection lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <FloatingWhatsApp lang={lang} t={t} />
    </div>
  );
}

export default App;
