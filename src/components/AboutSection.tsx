import { ShieldCheck, Clock, Award, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { assetUrl, COMPANY_INFO } from '../data/roofingData';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Safety-First Site Standards',
    description:
      'Every project begins with secure perimeter scaffolding, breathable underlays, and full public-liability protection.',
  },
  {
    icon: Compass,
    title: 'Precision Craftsmanship',
    description:
      'Accurate batten gauging, dressed Code 4/5 leadwork, and clean dry-fix ridge detailing engineered for British weather.',
  },
  {
    icon: Clock,
    title: 'Open 24 Hours, Every Day',
    description:
      'Storm damage and sudden leaks never wait for office hours. Our London crew is on call around the clock.',
  },
  {
    icon: Award,
    title: 'Transparent Estimates',
    description:
      'Clear written specifications, honest photo inspections, and durable materials backed by our workmanship commitment.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F7F4] text-[#14171C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Visual Montage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            <div className="group rounded-xl overflow-hidden bg-stone-200 border border-stone-200/80 aspect-[4/3] col-span-2">
              <img
                src={assetUrl('assets/aistudio/unnamed__3__44e5db68.jpg')}
                alt="Golden Crown Roofing LTD branded Vauxhall van parked on residential London street"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="group rounded-xl overflow-hidden bg-stone-200 border border-stone-200/80 aspect-[4/5]">
              <img
                src={assetUrl('assets/aistudio/unnamed__19__d58f0ff6.jpg')}
                alt="Golden Crown roofer fitting tiles from secure scaffolding"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="group rounded-xl overflow-hidden bg-[#14171C] border border-stone-200/80 aspect-[4/5] flex flex-col justify-between p-5 text-white">
              <img
                src={COMPANY_INFO.logo}
                alt="Golden Crown Roofing LTD crest"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-md object-cover mx-auto border border-[#C9A227]/30 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="text-center">
                <p className="font-display text-lg font-bold text-[#D4AF37]">
                  London NW10
                </p>
                <p className="mt-1 text-xs text-stone-300 leading-relaxed">
                  25 Inman Rd, London NW10 9JU · Serving Greater London 24/7
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial About Copy & 4 Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-[#9A7209] tracking-tight">
              About Golden Crown Roofing LTD
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171C] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Built on London Rooftops with Safe Methods and Precise Detailing.
            </h2>
            <p className="mt-5 text-base text-stone-600 leading-relaxed max-w-[65ch]">
              Based on Inman Road in London NW10, Golden Crown Roofing LTD delivers
              dependable residential and commercial roofing across North West and
              Greater London. Whether repairing a storm-damaged ridge tile at midnight
              or executing a complete strip-and-retile roof replacement, we treat every
              property with meticulous care and clear communication.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group p-5 rounded-xl bg-white border border-stone-200/90 hover:border-[#C9A227]/60 hover:-translate-y-0.5 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#F8F7F4] border border-stone-200 flex items-center justify-center text-[#9A7209] group-hover:bg-[#14171C] group-hover:text-[#D4AF37] group-hover:border-[#14171C] transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-[#14171C]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
