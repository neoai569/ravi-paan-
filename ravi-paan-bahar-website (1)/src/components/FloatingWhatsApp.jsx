import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export function FloatingWhatsApp({ lang, t }) {
  const waHref = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते रवि पान बहार, मुझे पान स्टॉल बुकिंग के बारे में बात करनी है।'
      : 'Hello Ravi Paan Bahar, I would like to inquire about booking a Banarasi paan stall.'
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp}
      className="whatsapp-pulse fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-3.5 sm:px-5 text-white font-bold text-sm shadow-2xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">{t.floatingWhatsapp}</span>
    </a>
  );
}
