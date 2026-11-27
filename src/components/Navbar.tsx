import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {NAV_LINKS, SALON_INFO} from '../data/salonData';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({onBookClick}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color] duration-300 ${
        scrolled
          ? 'bg-[#F8F5F0]/96 backdrop-blur-md border-b border-[#E9DFD2]'
          : 'bg-[#F8F5F0]/88 backdrop-blur-sm border-b border-[#E9DFD2]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-serif text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#30251F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] rounded-xs"
        >
          {SALON_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.05em] font-medium text-[#5E4F46]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#30251F] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[#B99A70] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] rounded-xs ${
                  isActive
                    ? 'text-[#30251F] after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5F0]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#30251F] hover:bg-[#E9DFD2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden bg-[#F8F5F0] border-t border-[#E9DFD2] px-5 py-6"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`py-3 px-2 text-base font-medium border-b border-[#E9DFD2]/70 transition-colors ${
                      isActive
                        ? 'text-[#30251F]'
                        : 'text-[#5E4F46] hover:text-[#30251F]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-5 w-full py-3.5 px-6 text-xs font-medium tracking-[0.06em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
