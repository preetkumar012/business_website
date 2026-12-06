import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl } from "@/lib/agency-config";

export function FloatingWhatsAppButton() {
  return (
    <div className="whatsapp-fab-wrap">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with Northstar Digital on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle aria-hidden="true" size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
