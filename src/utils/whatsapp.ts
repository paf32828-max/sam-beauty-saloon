import {SALON_INFO} from '../data/salonData';

export interface AppointmentBookingPayload {
  customerName: string;
  selectedService: string;
  preferredDate: string;
  preferredTime: string;
  additionalMessage?: string;
}

export const GENERAL_WHATSAPP_MESSAGE =
  'Hello Sam Beauty Salon! I visited your website and would like to know more about your services.';

export function buildGeneralWhatsAppUrl(): string {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    GENERAL_WHATSAPP_MESSAGE
  )}`;
}

export function buildServiceInquiryWhatsAppUrl(serviceTitle: string): string {
  const lines = [
    `Hello ${SALON_INFO.name}!`,
    ``,
    `I am interested in booking the following service:`,
    ``,
    `Service: ${serviceTitle}`,
    ``,
    `Please share further details and appointment availability.`,
    ``,
    `Thank you!`,
  ];

  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildAppointmentWhatsAppUrl({
  customerName,
  selectedService,
  preferredDate,
  preferredTime,
  additionalMessage,
}: AppointmentBookingPayload): string {
  const messageBody = additionalMessage?.trim() || 'None';
  const lines = [
    `Hello ${SALON_INFO.name}!`,
    ``,
    `I would like to book an appointment.`,
    ``,
    `Name: ${customerName.trim()}`,
    `Service: ${selectedService}`,
    `Preferred Date: ${preferredDate}`,
    `Preferred Time: ${preferredTime}`,
    `Additional Message: ${messageBody}`,
    ``,
    `Please confirm my appointment availability.`,
    ``,
    `Thank you!`,
  ];

  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function launchExternalUrl(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
