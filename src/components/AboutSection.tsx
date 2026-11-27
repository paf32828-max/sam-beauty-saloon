import {motion, useReducedMotion} from 'motion/react';
import {SALON_IMAGES, SALON_INFO} from '../data/salonData';
import {SalonImage} from './SalonImage';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F8F5F0] border-b border-[#E9DFD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, ease: EASE_LUXURY}}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
              About The Salon
            </p>
            <h2
              className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Welcome to {SALON_INFO.name}
            </h2>

            <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-[1.8] text-[#5E4F46] max-w-xl">
              <p>
                Located on Ayub Shah Road in Taxila, {SALON_INFO.name} offers a
                welcoming space dedicated to beauty, self-care and personal
                expression.
              </p>
              <p>
                We believe every beauty experience should feel thoughtful,
                comfortable and tailored to your individual preferences.
              </p>
              <p>
                Discover a selection of beauty services in an elegant and
                welcoming setting.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#E9DFD2] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] tracking-[0.04em] text-[#5E4F46]">
              <span>Ayub Shah Road, Taxila</span>
              <span aria-hidden="true" className="text-[#B99A70]">
                ·
              </span>
              <span>Personalized Appointments</span>
              <span aria-hidden="true" className="text-[#B99A70]">
                ·
              </span>
              <span>Welcoming Setting</span>
            </div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : {clipPath: 'inset(5% 0% 5% 0%)', opacity: 0.75}
            }
            whileInView={{clipPath: 'inset(0% 0% 0% 0%)', opacity: 1}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, delay: 0.08, ease: EASE_LUXURY}}
            className="lg:col-span-6"
          >
            <div className="bg-[#E9DFD2]/50 p-3 sm:p-4 border border-[#E9DFD2]">
              <div className="aspect-[4/3] lg:aspect-[16/13] w-full overflow-hidden group">
                <SalonImage
                  src={SALON_IMAGES.salonInterior}
                  alt="Contemporary ivory and champagne gold beauty salon interior"
                  fallbackLabel="Sam Beauty Salon Interior"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
