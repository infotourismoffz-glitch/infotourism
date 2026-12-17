const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')

export function getWhatsAppLink(message?: string): string | null {
  if (!whatsappNumber) return null

  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${whatsappNumber}${query}`
}
