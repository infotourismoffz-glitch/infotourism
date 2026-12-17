const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '919843279510').replace(/\D/g, '')

export function getWhatsAppLink(message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${whatsappNumber}${query}`
}
