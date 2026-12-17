import {
  ArrowRight,
  CarFront,
  FileText,
  IdCard,
  MessageCircle,
  UsersRound,
} from 'lucide-react'
import { getWhatsAppLink } from '../lib/whatsapp'

const whatsappLink = getWhatsAppLink('Hello, I am interested in the driver hiring opportunity.')

export function HiringPage() {
  return (
    <main className="hiring-page">
      <div className="hiring-page__inner page-shell">
        <div className="hiring-page__visual">
          <img alt="Professional driver ready to join the travel team" src="/driver-service.png" />
        </div>
        <section aria-labelledby="hiring-title" className="hiring-page__content">
          <span className="eyebrow hiring-page__eyebrow">DRIVER HIRING</span>
          <h1 id="hiring-title">
            Join Our <em>Driver Team</em>
          </h1>
          <p className="hiring-page__intro">
            We are looking for experienced and responsible car drivers to be a part of our travel
            team. Join us to support comfortable journeys for our customers.
          </p>
          <div className="hiring-page__highlights">
            <article>
              <span className="hiring-page__icon"><UsersRound aria-hidden="true" /></span>
              <span>
                <strong>Who Can Apply?</strong>
                <small>Experienced &amp; reliable drivers</small>
              </span>
            </article>
            <article>
              <span className="hiring-page__icon"><CarFront aria-hidden="true" /></span>
              <span>
                <strong>Job Type</strong>
                <small>Full-time / Part-time</small>
              </span>
            </article>
          </div>
          <div className="hiring-page__documents">
            <div className="hiring-page__documents-heading">
              <h2>Required Documents</h2>
              <span aria-hidden="true" />
            </div>
            <div className="hiring-page__document-list">
              <article>
                <IdCard aria-hidden="true" />
                <span><strong>Original</strong><small>Driving Licence</small></span>
              </article>
              <article>
                <IdCard aria-hidden="true" />
                <span><strong>Original</strong><small>Aadhaar Card</small></span>
              </article>
              <article>
                <FileText aria-hidden="true" />
                <span><strong>Terms &amp; Conditions</strong><small>(Signature Required)</small></span>
              </article>
            </div>
          </div>
          <a
            className="hiring-page__contact"
            href={whatsappLink ?? 'mailto:infotourismoffz@gmail.com?subject=Driver%20Hiring'}
            rel={whatsappLink ? 'noreferrer' : undefined}
            target={whatsappLink ? '_blank' : undefined}
          >
            <MessageCircle aria-hidden="true" />
            <span>Interested? Contact Us</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </section>
      </div>
    </main>
  )
}
