import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/roofingData';

const CATEGORIES: Array<'All Projects' | GalleryItem['category']> = [
  'All Projects',
  'Pitched & Tiling',
  'Flat Roofing',
  'Chimney & Leadwork',
  'Fascias & Gutters',
];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All Projects'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F8F7F4] text-[#14171C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Segmented Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9A7209] tracking-tight">
              Project Gallery
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171C] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Recent Roofing Work Across London.
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              Browse real installations, leadwork, flat roofs, and eaves upgrades by our
              team. Click any photograph to launch the full project slider.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter gallery by roofing trade"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFECE6] border border-stone-200/80 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A227] ${
                    active
                      ? 'bg-[#14171C] text-white'
                      : 'text-stone-700 hover:text-[#14171C] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bounded 4-Column Responsive Gallery Grid (keeps project photos sharp) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative text-left rounded-xl overflow-hidden bg-white border border-stone-200/90 hover:border-[#C9A227] hover:-translate-y-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-[#C9A227]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.location}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-200 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/60 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-xs text-stone-200 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs font-medium text-[#9A7209]">
                    {item.category}
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#14171C] group-hover:text-[#9A7209] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Slider Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#14171C] border border-white/15 rounded-xl overflow-hidden text-white"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                <div className="text-xs sm:text-sm text-stone-300 flex items-center gap-2">
                  <span className="font-semibold text-[#D4AF37] tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                  <span aria-hidden="true" className="text-stone-600">
                    ·
                  </span>
                  <span>{activeLightboxItem.category}</span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close project lightbox"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-stone-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Stage */}
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 flex items-center justify-center bg-[#0B0D10] rounded-lg border border-white/10 p-3 min-h-[260px]">
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[360px] w-auto rounded object-contain"
                  />
                </div>

                <div className="md:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#D4AF37]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{activeLightboxItem.location}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
                      {activeLightboxItem.title}
                    </h3>
                    <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                      {activeLightboxItem.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous photo"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 hover:border-[#D4AF37] text-stone-200 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next photo"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 hover:border-[#D4AF37] text-stone-200 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <a
                      href="#contact"
                      onClick={closeLightbox}
                      className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#111317] bg-[#D4AF37] hover:bg-[#E2BE4A] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Request Similar Work
                    </a>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="px-5 pb-5 pt-2 flex items-center gap-2 overflow-x-auto">
                {filteredItems.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Select ${thumb.title}`}
                    className={`w-14 h-14 rounded-md overflow-hidden shrink-0 border-2 transition-all ${
                      idx === lightboxIndex
                        ? 'border-[#D4AF37] scale-105'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
