import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/about' },
  { label: 'Hiring', href: '/hiring' },
  { label: 'Contact', href: '/contact' },
]

const bookingWhatsAppLink = getWhatsAppLink('Hello Info Tourism, I would like to book a car.')

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a aria-label="Panda Tourism home" className="wordmark" href="/#home">
        <img
          alt="Panda Tourism"
          className="wordmark__logo"
          src="/panda-tourism-logo.png"
        />
      </a>

      <nav aria-label="Main navigation" className="desktop-nav">
        {links.map((link) => (
          <a href={link.href} key={link.label}>{link.label}</a>
        ))}
      </nav>

      <div className="site-header__actions">
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile navigation"
            className="mobile-nav"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: -8 }}
          >
            {links.map((link) => (
              <a
                href={link.href}
                key={link.label}
                onClick={() => setMenuOpen(false)}
              >
                {link.label} <ArrowUpRight size={16} />
              </a>
            ))}
            <a
              className="mobile-nav__book"
              href={bookingWhatsAppLink ?? '/#booking'}
              onClick={() => setMenuOpen(false)}
              rel={bookingWhatsAppLink ? 'noreferrer' : undefined}
              target={bookingWhatsAppLink ? '_blank' : undefined}
            >
              Book a car <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
