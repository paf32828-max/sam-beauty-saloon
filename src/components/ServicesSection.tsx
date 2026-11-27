import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, Clock, Sparkles} from 'lucide-react';
import {SERVICE_CATEGORIES, type ServiceItem} from '../data/salonData';
import {buildServiceInquiryWhatsAppUrl} from '../utils/whatsapp';
import {SalonImage} from './SalonImage';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

type FilterOption = 'All' | ServiceItem['category'];

const FILTER_OPTIONS: FilterOption[] = ['All', 'Makeup', 'Hair', 'Skin & Care'];
const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const prefersReducedMotion = useReducedMotion();

  const visibleServices =
    activeFilter === 'All'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#E9DFD2]/45 border-b border-[#E9DFD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.65, ease: EASE_LUXURY}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#B9AA9A]/40"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
              Service Menu
            </p>
            <h2
              className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Our Beauty &amp; Grooming Services
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[#5E4F46] leading-[1.75]">
              Explore our suggested beauty services and get in touch to discuss
              your appointment.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter beauty services"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8F5F0] border border-[#E9DFD2] self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-4 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] ${
                    isActive
                      ? 'bg-[#30251F] text-[#F8F5F0]'
                      : 'text-[#5E4F46] hover:text-[#30251F]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {visibleServices.map((service, index) => {
            const whatsappHref = buildServiceInquiryWhatsAppUrl(service.title);

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.12}}
                transition={{
                  duration: 0.5,
                  delay: Math.min((index % 4) * 0.06, 0.24),
                  ease: EASE_LUXURY,
                }}
                className="group bg-white border border-[#E9DFD2] hover:border-[#B99A70] shadow-[0_6px_24px_-16px_rgba(48,37,31,0.12)] hover:shadow-[0_18px_38px_-18px_rgba(48,37,31,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E9DFD2]/85">
                    <div className="flex items-center gap-2 text-xs tracking-[0.08em] text-[#5E4F46] tabular-nums">
                      <span className="text-[#B99A70] font-semibold">
                        {service.number}
                      </span>
                      <span aria-hidden="true" className="text-[#B9AA9A]">
                        ·
                      </span>
                      <span>{service.category}</span>
                    </div>
                    <Sparkles
                      className="w-3.5 h-3.5 text-[#B99A70]/85 shrink-0 transition-transform duration-300 group-hover:rotate-12"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-serif text-[25px] lg:text-[26px] font-medium text-[#30251F] leading-snug">
                    {service.title}
                  </h3>

                  <div className="mt-4 aspect-[4/3] w-full overflow-hidden bg-[#F8F5F0] border border-[#E9DFD2]">
                    <SalonImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackLabel={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.7] text-[#5E4F46]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E9DFD2]/90">
                  {service.price || service.duration ? (
                    <div className="mb-4 flex items-baseline justify-between gap-3 text-xs text-[#30251F] tabular-nums">
                      {service.price && (
                        <span className="font-serif text-xl font-medium">
                          {service.price}
                        </span>
                      )}
                      {service.duration && (
                        <span className="inline-flex items-center gap-1.5 text-[#5E4F46]">
                          <Clock
                            className="w-3.5 h-3.5 text-[#B99A70]"
                            strokeWidth={1.5}
                          />
                          <span>{service.duration}</span>
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="mb-4 text-[13px] text-[#5E4F46] tracking-[0.01em]">
                      Pricing &amp; Availability on Request
                    </p>
                  )}

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSelectService?.(service.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[13px] font-medium tracking-[0.05em] text-[#F8F5F0] bg-[#30251F] group-hover:bg-[#3C2E26] hover:!bg-[#B99A70] hover:!text-[#30251F] active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    <span>Book via WhatsApp</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
