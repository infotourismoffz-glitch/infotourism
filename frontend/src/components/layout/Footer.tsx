import { ArrowUpRight } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

const currentYear = new Date().getFullYear()
const instagramLink = 'https://www.instagram.com/info_tourism_offz?jplx=MWxtaGxkd296NHdlbg=='
const whatsappLink = getWhatsAppLink(
  'Hello Info Tourism, I would like to make a booking enquiry. Please share available vehicles, rates, and booking details.',
)

export function Footer() {
  return (
    <footer className="site-footer">
      <div aria-hidden="true" className="site-footer__drive">
        <span className="site-footer__road" />
        <svg className="site-footer__car" viewBox="0 0 128 58">
          <path d="M10 39 20 24c3-5 7-7 13-7h42c6 0 11 3 15 8l13 14 12 4v8H9v-8z" fill="#e8edf0" />
          <path d="m31 21-9 14h26V21zm21 0v14h38l-8-10c-2-3-5-4-9-4z" fill="#183449" />
          <path d="M10 39h105v8H9v-6z" fill="#d6b66f" />
          <path d="M12 37h5v5h-5zm101 1h3v5h-3z" fill="#f3c665" />
          <g className="site-footer__wheel">
            <circle cx="33" cy="43" r="9" fill="#111a20" />
            <circle cx="33" cy="43" r="4" fill="#d6b66f" />
            <path d="M33 39v8m-4-4h8m-7-3 6 6m0-6-6 6" stroke="#edf0ee" strokeWidth="1" />
          </g>
          <g className="site-footer__wheel">
            <circle cx="91" cy="43" r="9" fill="#111a20" />
            <circle cx="91" cy="43" r="4" fill="#d6b66f" />
            <path d="M91 39v8m-4-4h8m-7-3 6 6m0-6-6 6" stroke="#edf0ee" strokeWidth="1" />
          </g>
        </svg>
      </div>
      <div className="site-footer__main page-shell">
        <div className="site-footer__brand">
          <a aria-label="Info Tourism home" className="site-footer__logo" href="/#home">
            <img alt="Info Tourism" src="/panda-tourism-logo.png" />
          </a>
          <p>Comfortable rides for everyday journeys and adventures farther afield.</p>
          <a className="site-footer__email" href="mailto:infotourismoffz@gmail.com">
            infotourismoffz@gmail.com <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <div aria-label="Social media" className="site-footer__social">
            <a
              aria-label="WhatsApp"
              href={whatsappLink}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon />
            </a>
            <a
              aria-label="Instagram"
              href={instagramLink}
              rel="noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <rect height="18" rx="5" stroke="currentColor" strokeWidth="1.8" width="18" x="3" y="3" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
        <div className="site-footer__links">
          <div>
            <span className="site-footer__heading">EXPLORE</span>
            <a href="/#home">Home</a>
            <a href="/about">Our story</a>
            <a href="/hiring">Hiring</a>
            <a href="/#services">Why choose us</a>
          </div>
          <div>
            <span className="site-footer__heading">PLAN YOUR RIDE</span>
            <a
              href={whatsappLink}
              rel="noreferrer"
              target="_blank"
            >
              Send a booking enquiry
            </a>
            <a href="/#fleet">Rental cars</a>
            <a href="/#driver-service">Active driver service</a>
          </div>
          <div>
            <span className="site-footer__heading">GET IN TOUCH</span>
            <a href="/contact">Contact us</a>
            <a href="mailto:infotourismoffz@gmail.com">Email our team</a>
            <a
              href={whatsappLink}
              rel="noreferrer"
              target="_blank"
            >
              WhatsApp booking <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom page-shell">
        <span>© {currentYear} Info Tourism. All rights reserved.</span>
        <span>MADE FOR THE WAY YOU MOVE.</span>
      </div>
    </footer>
  )
}
