import {motion, useReducedMotion} from 'motion/react';
import {Star} from 'lucide-react';
import {SALON_INFO} from '../data/salonData';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function ReviewsSection() {
  const {review} = SALON_INFO;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#E9DFD2]/45 border-b border-[#E9DFD2]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.25}}
        transition={{duration: 0.7, ease: EASE_LUXURY}}
        className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
      >
        <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
          Client Feedback
        </p>
        <h2
          className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
          style={{textWrap: 'balance'}}
        >
          Kind Words From Our Customers
        </h2>

        <div className="mt-12 bg-[#F8F5F0] border border-[#B9AA9A]/40 p-10 sm:p-16 shadow-[0_12px_36px_-22px_rgba(48,37,31,0.16)]">
          <div
            className="inline-flex items-center gap-2 mb-7"
            aria-label={`Rated ${review.rating} out of ${review.scale} stars`}
          >
            {Array.from({length: 5}).map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-[#B99A70] text-[#B99A70]"
                strokeWidth={1.5}
              />
            ))}
            <span className="ml-2.5 text-base font-medium text-[#30251F] tabular-nums">
              {review.rating} / {review.scale}
            </span>
          </div>

          <blockquote className="font-serif text-4xl sm:text-5xl italic text-[#30251F] leading-snug">
            “{review.quote}”
          </blockquote>

          <div className="mt-8 pt-6 border-t border-[#E9DFD2] inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-[#5E4F46]">
            <span className="font-semibold text-[#30251F]">
              {review.author}
            </span>
            <span aria-hidden="true" className="text-[#B99A70]">
              ·
            </span>
            <span>Google Review</span>
            <span aria-hidden="true" className="text-[#B99A70]">
              ·
            </span>
            <span>{review.sourceLabel}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
