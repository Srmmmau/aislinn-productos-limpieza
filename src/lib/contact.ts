const WHATSAPP_NUMBER = import.meta.env.PUBLIC_WHATSAPP_NUMBER;
const PHONE_NUMBER = import.meta.env.PUBLIC_PHONE_NUMBER;
const EMAIL = import.meta.env.PUBLIC_EMAIL;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function telUrl(number: string = PHONE_NUMBER): string {
  return `tel:+52${number}`;
}

export function mailtoUrl(subject?: string): string {
  return subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : `mailto:${EMAIL}`;
}

export function email(): string {
  return EMAIL;
}

export function formattedPhone(number: string = PHONE_NUMBER): string {
  // 5580187427 -> 55 8018 7427
  return `${number.slice(0, 2)} ${number.slice(2, 6)} ${number.slice(6)}`;
}
