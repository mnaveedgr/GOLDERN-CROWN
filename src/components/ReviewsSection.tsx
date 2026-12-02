import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO, REVIEWS } from '../data/roofingData';

export default function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxStart = Math.max(0, REVIEWS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleReviews = REVIEWS.slice(startIndex, startIndex + visibleCount);

  return (
    <section
      id="reviews"
      className="py-20 lg:py-28 bg-white border-y border-stone-200/80 text-[#14171C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading & Slider Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9A7209] tracking-tight">
              Client Reviews
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171C] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Homeowners &amp; Landlords Across London.
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              Verified feedback from residential roof replacements, chimney restorations,
              and 24-hour emergency callouts around London NW10.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client reviews"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-stone-300 bg-white text-stone-700 hover:text-[#14171C] hover:border-[#14171C] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A227]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client reviews"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-stone-300 bg-white text-stone-700 hover:text-[#14171C] hover:border-[#14171C] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A227]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated 3-Card Reviews Slider */}
        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={startIndex}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="group flex flex-col justify-between p-6 rounded-xl bg-[#F8F7F4] border border-stone-200/90 hover:border-[#C9A227]/70 hover:-translate-y-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div>
                    {/* Stars & Date */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1 text-[#C9A227]" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-[#C9A227] text-[#C9A227]"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-stone-500">{review.date}</span>
                    </div>

                    {/* Quote */}
                    <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-stone-200/90">
                    <p className="text-xs font-medium text-[#9A7209]">
                      {review.outcome}
                    </p>
                    <div className="mt-3">
                      <div className="font-display text-sm font-bold text-[#14171C]">
                        {review.author}
                      </div>
                      <div className="mt-0.5 text-xs text-stone-500 flex flex-wrap items-center gap-1.5">
                        <span>{review.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{review.area}</span>
                        <span aria-hidden="true">·</span>
                        <span>{review.service}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Slider Dots + Google Maps Profile Link */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={startIndex === idx}
                aria-label={`Show reviews starting at item ${idx + 1}`}
                onClick={() => setStartIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  startIndex === idx
                    ? 'w-8 bg-[#14171C]'
                    : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
              />
            ))}
          </div>

          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#14171C] hover:text-[#9A7209] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Golden Crown Roofing LTD on Google Maps</span>
            <ExternalLink className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
