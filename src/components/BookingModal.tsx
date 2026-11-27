import {useEffect, useState, type FormEvent} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {CheckCircle2, MessageCircle, X} from 'lucide-react';
import {SALON_INFO, SERVICE_CATEGORIES} from '../data/salonData';
import {
  buildAppointmentWhatsAppUrl,
  launchExternalUrl,
} from '../utils/whatsapp';

interface BookingModalProps {
  isOpen: boolean;
  preselectedService: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function BookingModal({
  isOpen,
  preselectedService,
  onClose,
}: BookingModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [selectedService, setSelectedService] = useState(
    preselectedService || SERVICE_CATEGORIES[0].title
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('12:00 PM');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim()) {
      setError('Please enter your name before continuing to WhatsApp.');
      return;
    }
    if (!selectedService) {
      setError('Please choose a service category.');
      return;
    }
    if (!preferredDate) {
      setError('Please select your preferred appointment date.');
      return;
    }
    if (!preferredTime) {
      setError('Please select a preferred appointment time.');
      return;
    }

    const url = buildAppointmentWhatsAppUrl({
      customerName,
      selectedService,
      preferredDate,
      preferredTime,
      additionalMessage,
    });

    setSubmittedUrl(url);
    launchExternalUrl(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={prefersReducedMotion ? false : {opacity: 0}}
          animate={{opacity: 1}}
          exit={prefersReducedMotion ? undefined : {opacity: 0}}
          transition={{duration: 0.24}}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#241B16]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : {opacity: 0, scale: 0.97, y: 12}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? undefined
                : {opacity: 0, scale: 0.98, y: 8}
            }
            transition={{duration: 0.28, ease: EASE_LUXURY}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#F8F5F0] border border-[#E9DFD2] shadow-2xl my-auto"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#E9DFD2]">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#B99A70] font-medium mb-1.5">
                  {SALON_INFO.name} · WhatsApp Booking
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-normal text-[#30251F] leading-tight"
                >
                  Book Your Appointment
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close appointment form"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center text-[#30251F] hover:bg-[#E9DFD2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="modal-booking-name"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-booking-name"
                    type="text"
                    required
                    autoFocus
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    placeholder="Your full name"
                    className="w-full h-12 px-4 text-[15px] bg-white text-[#30251F] placeholder:text-[#B9AA9A] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-booking-service"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2"
                  >
                    Selected Service *
                  </label>
                  <select
                    id="modal-booking-service"
                    value={selectedService}
                    onChange={(e) => {
                      setSelectedService(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-white text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] transition-colors"
                  >
                    {SERVICE_CATEGORIES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="General Beauty Consultation">
                      General Beauty Consultation
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="modal-booking-date"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2"
                  >
                    Preferred Appointment Date *
                  </label>
                  <input
                    id="modal-booking-date"
                    type="date"
                    required
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-white text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] transition-colors tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-booking-time"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="modal-booking-time"
                    value={preferredTime}
                    onChange={(e) => {
                      setPreferredTime(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-white text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] transition-colors tabular-nums"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-booking-message"
                  className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2"
                >
                  Additional Message
                </label>
                <textarea
                  id="modal-booking-message"
                  rows={3}
                  value={additionalMessage}
                  onChange={(e) => {
                    setAdditionalMessage(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Share any styling preferences, occasion details, or questions..."
                  className="w-full px-4 py-3 text-[15px] bg-white text-[#30251F] placeholder:text-[#B9AA9A] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] transition-colors resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#8B2E2E] bg-[#E9DFD2]/50 border border-[#8B2E2E]/30 px-4 py-3"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="bg-[#E9DFD2]/60 border border-[#B99A70]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1FA855] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <div className="text-sm text-[#30251F]">
                      <p className="font-medium">
                        Appointment request ready for {customerName.trim()}
                      </p>
                      <p className="text-[#5E4F46] mt-0.5 tabular-nums">
                        {selectedService} · {preferredDate} at {preferredTime}
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#1FA855] hover:bg-[#198E46] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E9DFD2]">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[13.5px] font-medium tracking-[0.05em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70]"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#1FA855]"
                    strokeWidth={1.75}
                  />
                  <span>Send Booking Request via WhatsApp</span>
                </button>
                <span className="text-xs text-[#5E4F46] tabular-nums">
                  WhatsApp: {SALON_INFO.phoneDisplay}
                </span>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
