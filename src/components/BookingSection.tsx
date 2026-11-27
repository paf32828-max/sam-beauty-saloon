import {useEffect, useState, type FormEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {CheckCircle2, MessageCircle, Sparkles} from 'lucide-react';
import {SALON_INFO, SERVICE_CATEGORIES} from '../data/salonData';
import {
  buildAppointmentWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  launchExternalUrl,
} from '../utils/whatsapp';

interface BookingSectionProps {
  preselectedService: string;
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

export function BookingSection({preselectedService}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [selectedService, setSelectedService] = useState(
    preselectedService || SERVICE_CATEGORIES[0].title
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('12:00 PM');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim()) {
      setError('Please enter your full name before continuing to WhatsApp.');
      return;
    }
    if (!selectedService) {
      setError('Please select a service category.');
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
      additionalMessage: message,
    });
    setSubmittedUrl(url);
    launchExternalUrl(url);
  };

  return (
    <section
      id="booking"
      className="py-20 sm:py-28 bg-[#F8F5F0] border-b border-[#E9DFD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, ease: EASE_LUXURY}}
            className="lg:col-span-5"
          >
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#B99A70] font-medium mb-4">
              Reservations
            </p>
            <h2
              className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[2.95rem] font-normal text-[#30251F] leading-[1.1] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Book Your Appointment
            </h2>
            <p className="mt-5 text-base sm:text-[17px] text-[#5E4F46] leading-[1.75]">
              Share your preferred service and appointment details. Our WhatsApp
              booking option makes it easy to get in touch.
            </p>

            <div className="mt-9 pt-8 border-t border-[#E9DFD2] space-y-6 text-[15px] text-[#5E4F46]">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#B99A70] font-medium mb-1.5">
                  WhatsApp Contact
                </p>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-[#30251F] hover:text-[#B99A70] transition-colors tabular-nums"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-xs tracking-[0.14em] text-[#B99A70] font-medium mb-1.5">
                  Business Location
                </p>
                <p className="text-base text-[#30251F] leading-relaxed">
                  {SALON_INFO.address}
                </p>
              </div>

              <div className="pt-4 flex items-center gap-3 text-xs tracking-[0.1em] text-[#5E4F46]">
                <Sparkles
                  className="w-4 h-4 text-[#B99A70] shrink-0"
                  strokeWidth={1.35}
                />
                <span>
                  Availability is confirmed personally by the salon via
                  WhatsApp.
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, delay: 0.08, ease: EASE_LUXURY}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E9DFD2] p-7 sm:p-11 space-y-6 shadow-[0_12px_36px_-22px_rgba(48,37,31,0.14)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    placeholder="Your full name"
                    className="w-full h-12 px-4 text-[15px] bg-[#F8F5F0]/60 text-[#30251F] placeholder:text-[#B9AA9A] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2.5"
                  >
                    Selected Service *
                  </label>
                  <select
                    id="booking-service"
                    value={selectedService}
                    onChange={(e) => {
                      setSelectedService(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-[#F8F5F0]/60 text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] focus:bg-white transition-colors"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2.5"
                  >
                    Preferred Appointment Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-[#F8F5F0]/60 text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] focus:bg-white transition-colors tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2.5"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => {
                      setPreferredTime(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full h-12 px-4 text-[15px] bg-[#F8F5F0]/60 text-[#30251F] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] focus:bg-white transition-colors tabular-nums"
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
                  htmlFor="booking-message"
                  className="block text-[13px] font-medium tracking-[0.04em] text-[#30251F] mb-2.5"
                >
                  Additional Message
                </label>
                <textarea
                  id="booking-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Share any styling preferences, occasion details, or questions..."
                  className="w-full px-4 py-3.5 text-[15px] bg-[#F8F5F0]/60 text-[#30251F] placeholder:text-[#B9AA9A] border border-[#B9AA9A]/50 focus:outline-none focus:border-[#B99A70] focus:bg-white transition-colors resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#8B2E2E] bg-[#F8F5F0] border border-[#8B2E2E]/30 px-4 py-3"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="bg-[#F8F5F0] border border-[#B99A70]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1FA855] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <div className="text-sm text-[#30251F]">
                      <p className="font-medium">
                        WhatsApp inquiry prepared for {customerName.trim()}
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
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1FA855] hover:bg-[#198E46] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[13.5px] font-medium tracking-[0.05em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A70] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#B99A70]"
                    strokeWidth={1.5}
                  />
                  <span>Send Booking Request via WhatsApp</span>
                </button>
                <span className="text-xs text-[#5E4F46] tabular-nums">
                  WhatsApp: {SALON_INFO.phoneDisplay}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
