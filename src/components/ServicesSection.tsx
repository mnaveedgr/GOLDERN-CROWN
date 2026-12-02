import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/roofingData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);

  const handleRequestQuote = (serviceTitle: string) => {
    onSelectServiceForQuote(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-white border-y border-stone-200/80 text-[#14171C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#9A7209] tracking-tight">
            Our Roofing Services
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171C] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Complete Roofing, Chimney &amp; Rainwater Solutions.
          </h2>
          <p className="mt-4 text-base text-stone-600 leading-relaxed">
            Select or hover over any trade below to inspect materials, technical scope,
            and real project examples from our London team.
          </p>
        </div>

        {/* Asymmetric Interactive Service Selector + Preview Stage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Interactive 7-Service List */}
          <div className="lg:col-span-7 divide-y divide-stone-200 border-y border-stone-200">
            {SERVICES.map((service) => {
              const isSelected = activeService.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveService(service)}
                  onMouseEnter={() => setActiveService(service)}
                  className={`w-full text-left py-5 px-4 sm:px-5 flex items-start justify-between gap-4 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group focus-visible:outline-2 focus-visible:outline-[#C9A227] ${
                    isSelected
                      ? 'bg-[#F8F7F4]'
                      : 'bg-white hover:bg-[#F8F7F4]/70'
                  }`}
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span
                      className={`font-display text-sm font-bold tabular-nums pt-0.5 transition-colors duration-150 ${
                        isSelected
                          ? 'text-[#9A7209]'
                          : 'text-stone-400 group-hover:text-stone-700'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <div>
                      <h3
                        className={`font-display text-lg sm:text-xl font-semibold transition-colors duration-150 ${
                          isSelected
                            ? 'text-[#14171C]'
                            : 'text-stone-800 group-hover:text-[#14171C]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-stone-600 leading-relaxed max-w-xl">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`mt-1 shrink-0 w-9 h-9 rounded-md flex items-center justify-center border transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#14171C] text-[#D4AF37] border-[#14171C] translate-x-0.5'
                        : 'bg-white text-stone-400 border-stone-200 group-hover:border-stone-400 group-hover:text-stone-800 group-hover:translate-x-0.5'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Sticky Craftsmanship Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-xl bg-[#14171C] text-white border border-stone-800 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Bounded Crisp Project Image */}
                  <div className="p-5 pb-0">
                    <div className="group relative rounded-lg overflow-hidden bg-[#0E1014] border border-white/10 aspect-[4/3]">
                      <img
                        src={activeService.image}
                        alt={activeService.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-stone-200">
                        <span className="font-medium text-[#D4AF37] tabular-nums">
                          Service {activeService.number}
                        </span>
                        <span>Golden Crown Project</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Specs */}
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {activeService.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-stone-300 leading-relaxed">
                      {activeService.details}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-stone-200"
                        >
                          <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => handleRequestQuote(activeService.title)}
                        className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111317] bg-[#D4AF37] hover:bg-[#E2BE4A] active:scale-[0.99] rounded-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <span>Get Quote for {activeService.title}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
