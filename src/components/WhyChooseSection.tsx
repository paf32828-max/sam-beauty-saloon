import {motion, useReducedMotion} from 'motion/react';
import {WHY_CHOOSE_US} from '../data/salonData';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-28 bg-[#30251F] text-[#F8F5F0]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, ease: EASE_LUXURY}}
            className="lg:col-span-5"
          >
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
              The Experience
            </p>
            <h2
              className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#F8F5F0] leading-[1.1] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Thoughtful Care at Every Step
            </h2>
            <p className="mt-5 text-base sm:text-[17px] text-[#E9DFD2] leading-[1.8] max-w-md">
              We focus on creating a relaxed, respectful salon visit where your
              comfort and personal style guide every appointment.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE_LUXURY,
                }}
                className="pt-6 border-t border-[#B9AA9A]/35"
              >
                <span className="font-serif text-2xl text-[#B99A70] tabular-nums block mb-3">
                  {pillar.number} —
                </span>
                <h3 className="font-serif text-[25px] lg:text-[26px] font-normal text-[#F8F5F0] mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#E9DFD2]/90">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
