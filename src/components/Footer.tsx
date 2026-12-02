import { COMPANY_INFO, SERVICES } from '../data/roofingData';

export default function Footer() {
  return (
    <footer className="bg-[#0E1014] text-stone-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="Golden Crown Roofing LTD — Home"
              className="inline-flex items-center"
            >
              <img
                src={COMPANY_INFO.logo}
                alt="Golden Crown Roofing LTD logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded object-cover border border-[#C9A227]/40"
              />
            </a>
            <p className="mt-4 text-sm text-stone-400 leading-relaxed max-w-sm">
              Top-quality, safe, and precise roofing services across London NW10 and
              surrounding boroughs. Available 24 hours a day for installations, repairs,
              and emergency callouts.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF37] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#D4AF37] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services & Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Roofing Services &amp; Contact
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm text-stone-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 text-sm space-y-1">
              <div className="text-white font-semibold tabular-nums">
                <a href={COMPANY_INFO.phoneHref} className="hover:text-[#D4AF37]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="text-stone-400">{COMPANY_INFO.email}</div>
              <div className="text-stone-400">{COMPANY_INFO.address}</div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Golden Crown Roofing LTD. All rights reserved.</p>
          <p>Open 24 Hours · London NW10 9JU</p>
        </div>
      </div>
    </footer>
  );
}
