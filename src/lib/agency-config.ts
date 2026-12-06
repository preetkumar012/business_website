export const agencyConfig = {
  brandName: "Northstar Digital",
  /**
   * Configurable WhatsApp phone number (digits with country code, no '+').
   * Override via VITE_WHATSAPP_NUMBER in `.env` when ready for production.
   * Current value is a dummy placeholder number.
   */
  whatsappNumber:
    (import.meta.env["VITE_WHATSAPP_NUMBER"] as string | undefined) || "919876543210",
  whatsappDefaultMessage:
    (import.meta.env["VITE_WHATSAPP_MESSAGE"] as string | undefined) ||
    "Hello Northstar Digital, I would like to discuss a digital project.",
  /**
   * Optional hero background video URL.
   * When unset or unavailable, the hero uses the optimized image + tech grid visual fallback.
   */
  heroVideoUrl: (import.meta.env["VITE_HERO_VIDEO_URL"] as string | undefined) || "",
  contactEmail:
    (import.meta.env["VITE_CONTACT_EMAIL"] as string | undefined) || "hello@northstardigital.example",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = agencyConfig.whatsappNumber.replace(/[^\d]/g, "");
  const message = encodeURIComponent(customMessage || agencyConfig.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${message}`;
}
