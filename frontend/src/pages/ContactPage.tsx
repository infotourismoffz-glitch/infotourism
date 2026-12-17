import { useState, type FormEvent } from 'react'
import { ArrowRight, CalendarDays, CarFront, Mail, MessageCircle, Phone, Send, UserRound } from 'lucide-react'
import { getWhatsAppLink } from '../lib/whatsapp'

const whatsappLink = getWhatsAppLink()

export function ContactPage() {
  const [statusMessage, setStatusMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const fullName = String(formData.get('fullName') ?? '').trim()
    const mobileNumber = String(formData.get('mobileNumber') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const enquiryFor = String(formData.get('enquiryFor') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const enquiryText = [
      'Info Tourism website enquiry',
      `Full name: ${fullName}`,
      `Mobile number: ${mobileNumber}`,
      `Email: ${email || 'Not provided'}`,
      `Enquiry for: ${enquiryFor}`,
      `Message: ${message}`,
    ].join('\n')
    const whatsappUrl = getWhatsAppLink(enquiryText)

    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatusMessage('WhatsApp opened with your enquiry. Send the message there to complete your request.')
      return
    }

    const subject = encodeURIComponent(`Website enquiry: ${enquiryFor}`)
    window.location.assign(
      `mailto:infotourismoffz@gmail.com?subject=${subject}&body=${encodeURIComponent(enquiryText)}`,
    )
    setStatusMessage('Your email draft is ready. Send it to complete your enquiry.')
  }

  return (
    <main className="contact-page">
      <div className="contact-page__heading page-shell">
        <span className="eyebrow contact-page__eyebrow">CONTACT US</span>
        <h1>Get in Touch <em>with Us</em></h1>
        <p>Have a question, booking request or driver enquiry? We’re here to help!</p>
      </div>
      <div className="contact-page__content page-shell">
        <aside aria-label="Contact information" className="contact-page__info">
          <div className="contact-info-card">
            <span className="contact-info-card__icon"><Phone aria-hidden="true" /></span>
            <div>
              <h2>Call / WhatsApp</h2>
              <a href="tel:+919843279510">+91 98432 79510</a>
              <a
                href={whatsappLink ?? 'tel:+919843279510'}
                rel={whatsappLink ? 'noreferrer' : undefined}
                target={whatsappLink ? '_blank' : undefined}
              >
                Message us on WhatsApp <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-card__icon"><Mail aria-hidden="true" /></span>
            <div>
              <h2>Email Us</h2>
              <a href="mailto:infotourismoffz@gmail.com">infotourismoffz@gmail.com</a>
            </div>
          </div>
          <div className="contact-page__photo">
            <img alt="A car ready for your next journey" src="/hero-car.jpg" />
            <span>Here for every journey.</span>
          </div>
        </aside>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__heading">
            <CalendarDays aria-hidden="true" />
            <span>
              <strong>Send an Enquiry</strong>
              <small>Fill in the details and our team will get back to you shortly.</small>
            </span>
          </div>
          <div className="contact-form__fields">
            <label className="contact-form__field">
              <span>Full Name <b>*</b></span>
              <span className="contact-form__control">
                <UserRound aria-hidden="true" />
                <input autoComplete="name" maxLength={100} minLength={2} name="fullName" placeholder="Enter your full name" required />
              </span>
            </label>
            <label className="contact-form__field">
              <span>Mobile Number <b>*</b></span>
              <span className="contact-form__control">
                <Phone aria-hidden="true" />
                <input autoComplete="tel" inputMode="tel" maxLength={20} name="mobileNumber" pattern="\+?[0-9\s()-]{8,20}" placeholder="Enter your mobile number" required />
              </span>
            </label>
            <label className="contact-form__field">
              <span>Email Address <small>(Optional)</small></span>
              <span className="contact-form__control">
                <Mail aria-hidden="true" />
                <input autoComplete="email" maxLength={254} name="email" placeholder="Enter your email address" type="email" />
              </span>
            </label>
            <label className="contact-form__field">
              <span>Enquiry For <b>*</b></span>
              <span className="contact-form__control">
                <CarFront aria-hidden="true" />
                <select defaultValue="" name="enquiryFor" required>
                  <option disabled value="">Choose an enquiry type</option>
                  <option value="Car rental">Car rental</option>
                  <option value="Driver hiring">Driver hiring</option>
                  <option value="Airport transfer">Airport transfer</option>
                  <option value="Outstation travel">Outstation travel</option>
                  <option value="Other">Other</option>
                </select>
              </span>
            </label>
            <label className="contact-form__field contact-form__field--message">
              <span>Your Message <b>*</b></span>
              <span className="contact-form__control contact-form__control--textarea">
                <MessageCircle aria-hidden="true" />
                <textarea maxLength={2000} minLength={5} name="message" placeholder="Tell us how we can help..." required rows={4} />
              </span>
            </label>
          </div>
          <button className="contact-form__submit" type="submit">
            <Send aria-hidden="true" size={18} />
            Submit Enquiry
            <ArrowRight aria-hidden="true" size={18} />
          </button>
          {statusMessage && <p className="contact-form__status" role="status">{statusMessage}</p>}
        </form>
      </div>
    </main>
  )
}
