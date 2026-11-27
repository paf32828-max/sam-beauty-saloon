import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/salonData';
import {SalonImage} from './SalonImage';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  // Pair items into 3 balanced vertical columns on desktop so every column aligns at bottom
  const columns = [
    [
      {item: GALLERY_ITEMS[0], idx: 0},
      {item: GALLERY_ITEMS[1], idx: 1},
    ],
    [
      {item: GALLERY_ITEMS[2], idx: 2},
      {item: GALLERY_ITEMS[3], idx: 3},
    ],
    [
      {item: GALLERY_ITEMS[4], idx: 4},
      {item: GALLERY_ITEMS[5], idx: 5},
    ],
  ];

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#F8F5F0] border-b border-[#E9DFD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.65, ease: EASE_LUXURY}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
              Editorial Portfolio
            </p>
            <h2
              className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              A Glimpse Into Our Craft
            </h2>
          </div>
          <p className="text-base sm:text-[17px] text-[#5E4F46] max-w-md leading-[1.75]">
            A curated glimpse of beauty, styling and salon inspiration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start">
          {columns.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-6 sm:gap-7 ${
                colIdx === 2
                  ? 'md:col-span-2 lg:col-span-1 md:grid md:grid-cols-2 lg:flex lg:flex-col'
                  : ''
              }`}
            >
              {col.map(({item, idx}) => (
                <motion.figure
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.6, y: 12}
                  }
                  whileInView={{
                    clipPath: 'inset(0% 0% 0% 0%)',
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{once: true, amount: 0.14}}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(colIdx * 0.08, 0.22),
                    ease: EASE_LUXURY,
                  }}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="relative block w-full text-left overflow-hidden bg-[#E9DFD2] border border-[#B9AA9A]/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                  >
                    <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                      <SalonImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#30251F]/78 via-[#30251F]/16 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5 sm:p-6"
                    >
                      <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                        <p className="text-[11px] tracking-[0.16em] text-[#E9DFD2]">
                          {item.category}
                        </p>
                        <p className="font-serif text-2xl text-[#F8F5F0] mt-0.5">
                          {item.title}
                        </p>
                      </div>
                      <span className="w-9 h-9 bg-[#F8F5F0]/92 text-[#30251F] flex items-center justify-center shrink-0">
                        <Expand className="w-4 h-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </button>

                  <figcaption className="pt-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-serif text-xl sm:text-[22px] text-[#30251F] block">
                        {item.title}
                      </span>
                      <span className="text-[13px] sm:text-sm text-[#5E4F46] mt-0.5 block">
                        {item.caption}
                      </span>
                    </div>
                    <span className="text-[11px] tracking-[0.1em] text-[#B99A70] whitespace-nowrap shrink-0">
                      {item.category}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={prefersReducedMotion ? false : {opacity: 0}}
            animate={{opacity: 1}}
            exit={prefersReducedMotion ? undefined : {opacity: 0}}
            transition={{duration: 0.24}}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#241B16]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : {opacity: 0, scale: 0.97, y: 10}
              }
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={
                prefersReducedMotion
                  ? undefined
                  : {opacity: 0, scale: 0.98, y: 8}
              }
              transition={{duration: 0.3, ease: EASE_LUXURY}}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#F8F5F0] border border-[#E9DFD2] overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#E9DFD2]">
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#B99A70]">
                    {selectedItem.category} ·{' '}
                    <span className="tabular-nums">
                      {selectedIndex + 1} / {GALLERY_ITEMS.length}
                    </span>
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#30251F]">
                    {selectedItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={handlePrev}
                    className="w-10 h-10 inline-flex items-center justify-center text-[#30251F] hover:bg-[#E9DFD2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={handleNext}
                    className="w-10 h-10 inline-flex items-center justify-center text-[#30251F] hover:bg-[#E9DFD2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Close image preview"
                    onClick={() => setSelectedIndex(null)}
                    className="w-10 h-10 inline-flex items-center justify-center text-[#30251F] hover:bg-[#E9DFD2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="max-h-[72vh] overflow-hidden bg-[#E9DFD2]/40 flex items-center justify-center p-2 sm:p-4">
                <SalonImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  fallbackLabel={selectedItem.title}
                  loading="eager"
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="px-5 sm:px-7 py-3.5 border-t border-[#E9DFD2] bg-[#F8F5F0]">
                <p className="text-sm text-[#5E4F46]">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
