export const SITE_URL = "https://www.kitextrading.com";

export const COMPANY = {
  name: "KITEX TRADING",
  email: "info@kitextrading.com",
  phone: "+974 5997 3623",
  phoneRaw: "+97459973623",
  whatsapp: "97459973623",
  whatsappDisplay: "+974 5997 3623",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE = `Hello KITEX TRADING,

I would like to enquire about industrial spare parts.

Company Name:

Product Required:

Part Number (if available):

Manufacturer:

Machine Model:

Quantity:

Please provide your quotation.

Thank you.`;

/**
 * Generates a production-ready URL-encoded WhatsApp link using the centralized company configuration.
 */
export function getWhatsAppLink(customMessage?: string): string {
  const message = customMessage || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}
