import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {SALON_IMAGES, SALON_INFO} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function HeroSection({onBookClick, onExploreClick}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative w-full min-h-[82vh] sm:min-h-[88vh] flex items-end lg:items-center overflow-hidden bg-[#30251F]"
    >
      {/* Hero editorial photograph with subtle clip-path entrance & scale settle */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : {clipPath: 'inset(3% 0% 3% 0%)', scale: 1.05, opacity: 0.88}
        }
        animate={{clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1}}
        transition={{duration: 1.05, ease: EASE_LUXURY}}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <SalonImage
          src={SALON_IMAGES.heroCampaign}
          alt="Sam Beauty Salon editorial beauty portrait in warm champagne light"
          fallbackLabel={SALON_INFO.name}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-[58%_18%] sm:object-[55%_20%] lg:object-[center_18%]"
        />
      </motion.div>

      {/* Directional contrast scrim leaving subject face clear while ensuring high text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#211813]/92 via-[#211813]/50 to-[#211813]/15 lg:bg-gradient-to-r lg:from-[#211813]/88 lg:via-[#211813]/45 lg:to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-xl lg:max-w-[600px]">
          <motion.p
            initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.1, ease: EASE_LUXURY}}
            className="text-[11px] sm:text-xs tracking-[0.22em] text-[#E9DFD2] mb-5 font-medium"
          >
            SAM BEAUTY SALON · TAXILA, PAKISTAN
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : {opacity: 0, y: 30}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.75, delay: 0.2, ease: EASE_LUXURY}}
              className="font-serif text-[2.85rem] sm:text-[3.75rem] lg:text-[4.25rem] leading-[1.06] font-normal text-[#F8F5F0] tracking-tight"
            >
              <span className="block">{SALON_INFO.taglineLine1}</span>
              <span className="block">{SALON_INFO.taglineLine2}</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.35, ease: EASE_LUXURY}}
            className="mt-6 text-base sm:text-lg lg:text-[19px] leading-[1.7] text-[#F0E8DC] max-w-lg font-normal"
          >
            {SALON_INFO.heroSubtitle}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.48, ease: EASE_LUXURY}}
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-[13px] font-medium tracking-[0.06em] text-[#30251F] bg-[#F8F5F0] hover:bg-[#E9DFD2] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight
                className="w-4 h-4 text-[#B99A70] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center px-8 py-4 text-[13px] font-medium tracking-[0.06em] text-[#F8F5F0] border border-[#F8F5F0]/50 hover:border-[#B99A70] hover:text-[#E9DFD2] bg-[#30251F]/30 backdrop-blur-xs active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
            >
              Explore Our Services
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
