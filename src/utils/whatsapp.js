import { CONFIG } from "@/global-config";

// wa.me takes the number with its country code and digits only
export function whatsappLink(message) {
  const number = CONFIG.whatsappNumber.replace(/\D/g, "");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
