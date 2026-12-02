import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, SERVICES } from '../data/roofingData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  message: string;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    postcode: '',
    service: preselectedService || SERVICES[0].title,
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const todayName = new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(
    new Date()
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!/^\+?[0-9()-]{9,18}$/.test(cleanPhone)) {
      setError('Please provide a valid UK phone number so we can reach you.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      setError('Please include a short description of your roofing requirement.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8F7F4] text-[#14171C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#9A7209] tracking-tight">
            Contact Us
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171C] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Request a Free Roofing Estimate or 24-Hour Emergency Callout.
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Reach our London NW10 team directly by phone or submit your project details
            below for a prompt inspection and written quote.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Interactive Validated Quote Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white border border-stone-200/90 rounded-xl p-6 sm:p-8"
          >
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#14171C]">
                  Estimate Request Received
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-[#14171C]">{form.name}</span>.
                  Our roofing specialist will contact you on{' '}
                  <span className="font-medium tabular-nums text-[#14171C]">
                    {form.phone}
                  </span>{' '}
                  regarding <span className="font-medium">{form.service}</span>.
                </p>
                <p className="mt-4 text-xs text-stone-500">
                  For urgent leaks right now, call {COMPANY_INFO.phoneDisplay} (Open 24 hours).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      postcode: '',
                      service: SERVICES[0].title,
                      message: '',
                    });
                  }}
                  className="mt-6 px-5 py-2.5 text-sm font-semibold text-[#111317] bg-[#D4AF37] hover:bg-[#E2BE4A] rounded-md transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] placeholder:text-stone-400 focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 7404 000000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] placeholder:text-stone-400 tabular-nums focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.co.uk"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] placeholder:text-stone-400 focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-postcode"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      London Postcode / Area
                    </label>
                    <input
                      id="contact-postcode"
                      type="text"
                      value={form.postcode}
                      onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                      placeholder="e.g. NW10 9JU"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] placeholder:text-stone-400 focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-stone-800 mb-1.5"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-stone-800 mb-1.5"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your roof type, any leak symptoms, or preferred inspection times..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-stone-300 rounded-md text-[#14171C] placeholder:text-stone-400 focus:outline-none focus:border-[#9A7209] focus:bg-white transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#111317] bg-[#D4AF37] hover:bg-[#E2BE4A] active:scale-[0.99] rounded-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#14171C]"
                >
                  <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Submit Quote Request</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right 5 Cols: Contact Card, 24-Hour Hours & Google Maps Location */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Direct Contact & Google Maps Card */}
            <div className="bg-[#14171C] text-white rounded-xl p-6 sm:p-7 border border-stone-800">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D4AF37]">
                    {COMPANY_INFO.hoursStatus}
                  </p>
                </div>
                <img
                  src={COMPANY_INFO.logo}
                  alt="Golden Crown Roofing LTD"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-md object-cover border border-[#C9A227]/30 shrink-0"
                />
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-3 text-stone-200 hover:text-[#D4AF37] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-stone-400">24-Hour Telephone</div>
                    <div className="font-semibold tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-3 text-stone-200 hover:text-[#D4AF37] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-stone-400">Email</div>
                    <div className="font-medium break-all">{COMPANY_INFO.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-stone-200">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-stone-400">London Address</div>
                    <div className="font-medium">{COMPANY_INFO.address}</div>
                    <div className="mt-0.5 text-xs text-stone-400 tabular-nums">
                      {COMPANY_INFO.coordinates}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-[#D4AF37] hover:text-[#111317] border border-white/15 hover:border-[#D4AF37] rounded-md transition-all duration-150"
                >
                  <span>Open Location in Google Maps</span>
                  <ExternalLink className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* 7-Day Opening Hours Table */}
            <div className="bg-white rounded-xl p-6 border border-stone-200/90">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9A7209]" />
                  <h3 className="font-display text-base font-bold text-[#14171C]">
                    Opening Hours
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#9A7209]">
                  Open now
                </span>
              </div>

              <dl className="mt-3 divide-y divide-stone-100 text-sm">
                {COMPANY_INFO.openingHours.map((entry) => {
                  const isToday = entry.day === todayName;
                  return (
                    <div
                      key={entry.day}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? 'font-semibold text-[#14171C]' : 'text-stone-600'
                      }`}
                    >
                      <dt>
                        {entry.day}
                        {isToday ? ' (Today)' : ''}
                      </dt>
                      <dd className="tabular-nums text-[#9A7209] font-medium">
                        {entry.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
