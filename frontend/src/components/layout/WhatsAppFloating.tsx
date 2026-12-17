import { getWhatsAppLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

const whatsappLink = getWhatsAppLink(
  'Hello Info Tourism, I would like details about booking a car, rental vehicles, or the active driver service.',
)

export function WhatsAppFloating() {
  return (
    <a
      aria-label="Chat with Info Tourism on WhatsApp"
      className="whatsapp-floating"
      href={whatsappLink}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="whatsapp-floating__icon">
        <WhatsAppIcon />
      </span>
    </a>
  )
}
