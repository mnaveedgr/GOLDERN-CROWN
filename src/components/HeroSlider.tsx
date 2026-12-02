import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/roofingData';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(nextSlide, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="home"
      className="relative bg-[#0E1014] text-white pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden"
    >
      {/* Subtle architectural slate grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Focal Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#D4AF37] mb-5"
              >
                <span>London NW10 9JU</span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span>Open 24 Hours</span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span>Residential &amp; Commercial</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold tracking-tight text-white leading-[1.08] text-[clamp(2.25rem,4vw,3.65rem)] max-w-xl"
                style={{ textWrap: 'balance' }}
              >
                Strong, Safe &amp; Precise Roofing Built to Last.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-base sm:text-lg text-stone-300 leading-relaxed max-w-[60ch]"
              >
                Welcome to Golden Crown Roofing LTD. We provide top-quality roof
                installations, flat roofing, chimney repairs, and 24-hour emergency leak
                response across London. Your satisfaction is our priority.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#111317] bg-[#D4AF37] hover:bg-[#E2BE4A] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="group inline-flex items-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-medium text-white border border-white/15 hover:border-[#D4AF37]/60 hover:bg-white/5 rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] transition-transform duration-200 group-hover:scale-110" />
                  <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Clean trust strip aligned at bottom of left hero column */}
            <div className="mt-12 pt-6 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                  24/7
                </div>
                <div className="mt-1 text-xs sm:text-sm text-stone-400">
                  Emergency Callouts
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                  7 Core
                </div>
                <div className="mt-1 text-xs sm:text-sm text-stone-400">
                  Roofing Trades
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#D4AF37] tabular-nums">
                  NW10
                </div>
                <div className="mt-1 text-xs sm:text-sm text-stone-400">
                  London &amp; Surrounds
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Slider Showcase */}
          <div
            className="lg:col-span-6 flex flex-col justify-between bg-[#161920] border border-white/10 rounded-xl p-5 sm:p-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Slider Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-300">
                <span className="text-[#D4AF37] tabular-nums">
                  0{currentIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span className="truncate">{activeSlide.category}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous project slide"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/10 bg-[#0E1014] text-stone-300 hover:text-white hover:border-[#D4AF37]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next project slide"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/10 bg-[#0E1014] text-stone-300 hover:text-white hover:border-[#D4AF37]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Animated Dual-Frame Project Media Stage (keeps native photo sharpness) */}
            <div className="relative my-5 min-h-[300px] sm:min-h-[330px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-12 gap-3 h-full"
                >
                  {/* Primary Crisp Framed Image */}
                  <div className="col-span-12 sm:col-span-8 group relative rounded-lg overflow-hidden bg-[#0E1014] border border-white/10 aspect-[4/3]">
                    <img
                      src={activeSlide.primaryImage}
                      alt={activeSlide.primaryAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs text-stone-200">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{activeSlide.location}</span>
                    </div>
                  </div>

                  {/* Secondary Detail Frame + Logo Stamp */}
                  <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3">
                    <div className="group relative rounded-lg overflow-hidden bg-[#0E1014] border border-white/10 aspect-[4/3] sm:aspect-auto sm:h-40">
                      <img
                        src={activeSlide.secondaryImage}
                        alt={activeSlide.secondaryAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    </div>
                    <div className="rounded-lg bg-[#0E1014] border border-white/10 p-3 flex flex-col items-center justify-center text-center">
                      <img
                        src={COMPANY_INFO.logo}
                        alt="Golden Crown Roofing LTD seal"
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded object-cover"
                      />
                      <span className="mt-2 text-[11px] font-medium text-[#D4AF37]">
                        Quality Guaranteed
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Active Slide Details & Progress Bar Dots */}
            <div className="pt-4 border-t border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-stone-400 leading-relaxed">
                    {activeSlide.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Slide Indicators */}
              <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Choose project slide">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View slide ${index + 1}: ${slide.title}`}
                      onClick={() => setCurrentIndex(index)}
                      className="group py-2 flex-1 focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded"
                    >
                      <span
                        className={`block h-1 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#D4AF37]'
                            : 'bg-white/15 group-hover:bg-white/35'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
