import React, { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';

export function GallerySection({ t }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedIdx, setSelectedIdx] = useState(null);

  const filteredItems =
    activeFilter === 'all'
      ? t.gallery.items
      : t.gallery.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, filteredItems.length]);

  const activeItem = selectedIdx !== null ? filteredItems[selectedIdx] : null;

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-[#FAF6EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#14533D] mb-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span>{t.gallery.eyebrow}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071A12] mb-4">
            {t.gallery.title}
          </h2>
          <p className="text-[#0D261C]/80 text-base sm:text-lg leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {t.gallery.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setSelectedIdx(null);
                }}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B2E21] text-[#E8C96D] border border-[#D4AF37] shadow-md'
                    : 'bg-[#F4EDE0] text-[#0D261C] border border-[#D4AF37]/30 hover:border-[#D4AF37]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative text-left rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#071A12] shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A12]/90 via-[#071A12]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#071A12]/70 backdrop-blur-sm border border-[#D4AF37]/50 text-[#E8C96D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-4 w-4" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5">
                <h3 className="font-display text-xl font-bold text-[#FAF6EE] mb-1">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#FAF6EE]/80 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A12]/95 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden border border-[#D4AF37]/50 bg-[#0B2E21] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-[#071A12]/85 border border-[#D4AF37]/50 text-[#FAF6EE] hover:text-[#E8C96D] flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx((selectedIdx - 1 + filteredItems.length) % filteredItems.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#071A12]/80 border border-[#D4AF37]/50 text-[#FAF6EE] hover:text-[#E8C96D] flex items-center justify-center cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((selectedIdx + 1) % filteredItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#071A12]/80 border border-[#D4AF37]/50 text-[#FAF6EE] hover:text-[#E8C96D] flex items-center justify-center cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-display text-2xl font-bold text-[#E8C96D] mb-1">
                {activeItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF6EE]/85">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
