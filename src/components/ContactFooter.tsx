import {motion, useReducedMotion} from 'motion/react';
import {ExternalLink, MapPin, MessageCircle, Phone} from 'lucide-react';
import {NAV_LINKS, SALON_INFO} from '../data/salonData';
import {buildGeneralWhatsAppUrl} from '../utils/whatsapp';
import {SalonMap} from './SalonMap';

interface ContactFooterProps {
  quotaExceeded: boolean;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function ContactFooter({quotaExceeded}: ContactFooterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <section
        id="contact"
        className="py-20 sm:py-28 bg-[#E9DFD2]/45 border-b border-[#E9DFD2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.65, ease: EASE_LUXURY}}
              className="lg:col-span-5"
            >
              <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
                Visit &amp; Connect
              </p>
              <h2
                className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
                style={{textWrap: 'balance'}}
              >
                {SALON_INFO.name}
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[#5E4F46] leading-[1.75]">
                Reach out by phone or WhatsApp for appointments, directions, and
                service inquiries in Taxila.
              </p>

              <div className="mt-8 space-y-6 border-t border-[#B9AA9A]/35 pt-8">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#B99A70] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5E4F46] mb-1">
                      Address
                    </p>
                    <p className="text-[15px] sm:text-base text-[#30251F] leading-relaxed">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#B99A70] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5E4F46] mb-1">
                      Phone
                    </p>
                    <a
                      href={SALON_INFO.phoneHref}
                      className="text-[15px] sm:text-base font-medium text-[#30251F] hover:text-[#B99A70] transition-colors tabular-nums"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                >
                  <Phone
                    className="w-4 h-4 text-[#B99A70]"
                    strokeWidth={1.5}
                  />
                  <span>Call Now</span>
                </a>

                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#30251F] bg-[#F8F5F0] border border-[#30251F]/25 hover:border-[#B99A70] hover:text-[#B99A70] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-[13px] font-medium text-[#5E4F46] hover:text-[#30251F] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.7, delay: 0.08, ease: EASE_LUXURY}}
              className="lg:col-span-7"
            >
              <SalonMap quotaExceeded={quotaExceeded} />
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-[#F8F5F0] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E9DFD2]">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#30251F]">
                {SALON_INFO.name}
              </p>
              <p className="mt-3 text-sm sm:text-[15px] text-[#5E4F46] leading-[1.75] max-w-sm">
                A welcoming beauty salon in Taxila dedicated to thoughtful
                self-care, personalized styling, and serene appointments.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs tracking-[0.16em] text-[#B99A70] font-medium mb-4">
                Navigation
              </p>
              <nav
                aria-label="Footer navigation"
                className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#5E4F46]"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-[#30251F] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs tracking-[0.16em] text-[#B99A70] font-medium mb-4">
                Contact &amp; Location
              </p>
              <div className="space-y-3 text-sm text-[#5E4F46]">
                <p className="leading-relaxed text-[#30251F]">
                  {SALON_INFO.address}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="font-medium text-[#30251F] hover:text-[#B99A70] transition-colors tabular-nums"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-[#B9AA9A]">
                    ·
                  </span>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#30251F] hover:text-[#B99A70] transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5E4F46]">
            <p>
              &copy; {new Date().getFullYear()} {SALON_INFO.name}. All rights
              reserved.
            </p>
            <p>Taxila, Pakistan</p>
          </div>
        </div>
      </footer>
    </>
  );
}
