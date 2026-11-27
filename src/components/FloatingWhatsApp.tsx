import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {buildGeneralWhatsAppUrl} from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-3">
      {/* Desktop hover/focus tooltip */}
      <div
        role="tooltip"
        className={`hidden sm:flex items-center px-3.5 py-2 text-xs font-medium tracking-[0.03em] text-[#30251F] bg-[#F8F5F0] border border-[#E9DFD2] shadow-md whitespace-nowrap pointer-events-none transition-all duration-200 ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        Chat with us on WhatsApp
      </div>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -4, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        whileHover={prefersReducedMotion ? undefined : {scale: 1.06}}
        whileTap={prefersReducedMotion ? undefined : {scale: 0.95}}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1FA855] hover:bg-[#198E46] text-white flex items-center justify-center shadow-lg ring-2 ring-[#F8F5F0] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5F0]"
      >
        {/* Official WhatsApp glyph */}
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.349.615 4.642 1.783 6.662L2.667 29.333l6.835-1.792a13.28 13.28 0 0 0 6.502 1.694h.006c7.363 0 13.337-5.974 13.337-13.337 0-3.562-1.387-6.912-3.905-9.43a13.255 13.255 0 0 0-9.438-3.801zm7.756 18.895c-.325.915-1.883 1.751-2.616 1.856-.676.098-1.533.14-2.473-.158-.57-.182-1.302-.424-2.238-.828-3.937-1.7-6.509-5.676-6.706-5.938-.197-.262-1.601-2.13-1.601-4.063 0-1.933 1.012-2.884 1.371-3.277.359-.393.784-.492 1.046-.492.262 0 .523.003.752.014.242.011.566-.092.885.676.325.784 1.11 2.716 1.208 2.912.098.197.163.426.033.688-.131.262-.197.426-.393.655-.197.229-.413.511-.589.687-.197.197-.402.41-.172.804.229.393 1.019 1.682 2.189 2.725 1.503 1.341 2.771 1.756 3.164 1.953.393.197.622.164.851-.098.229-.262.982-1.147 1.244-1.54.262-.393.524-.328.885-.197.361.131 2.293 1.081 2.686 1.278.393.197.655.295.753.459.098.164.098.95-.227 1.865z" />
        </svg>
      </motion.a>
    </div>
  );
}
