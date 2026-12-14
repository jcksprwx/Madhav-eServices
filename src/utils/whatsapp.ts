import { BUSINESS_CONFIG } from '../config/business';

/**
 * Builds a prefilled WhatsApp click-to-chat URL using the central business config.
 */
export function buildWhatsAppUrl(serviceName?: string, customMessage?: string): string {
  const number = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  let message = customMessage;

  if (!message) {
    message = serviceName
      ? `Hello ${BUSINESS_CONFIG.name}, I would like to enquire about ${serviceName}.`
      : `Hello ${BUSINESS_CONFIG.name}, I would like to enquire about your digital services.`;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
