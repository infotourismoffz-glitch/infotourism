import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Headphones,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { FeaturedFleet, FleetSeatSelector } from './components/home/FeaturedFleet'
import { BookingSearch } from './components/home/BookingSearch'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { WhatsAppFloating } from './components/layout/WhatsAppFloating'
import { services } from './content/homepage'
import { getWhatsAppLink } from './lib/whatsapp'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HiringPage } from './pages/HiringPage'

const rideWhatsAppLink = getWhatsAppLink('Hello Info Tourism, I would like to book a ride.')
const driverWhatsAppLink = getWhatsAppLink(
  'Hello Info Tourism, I am interested in booking an active driver for my car.',
)

function HomePage() {
  const [selectedSeats, setSelectedSeats] = useState(5)

  return (
    <>
      <main>
        <section className="hero" id="home">
          <div className="hero__image" aria-hidden="true" />
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__content page-shell">
            <motion.div
              className="hero__copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                THE ART OF ARRIVING
              </span>
              <h1>
                Your journey.
                <br />
                <em>Your way.</em>
              </h1>
              <p>
                From everyday rides to unforgettable road trips,
                discover the right vehicle for every adventure with Panda Tourism.
              </p>
              <div className="hero__actions">
                <a
                  className="button button--gold"
                  href={rideWhatsAppLink ?? '#booking'}
                  rel={rideWhatsAppLink ? 'noreferrer' : undefined}
                  target={rideWhatsAppLink ? '_blank' : undefined}
                >
                  Book your ride <ArrowRight size={16} />
                </a>
                <a className="text-link text-link--light" href="#fleet">
                  Explore the fleet <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <FleetSeatSelector activeSeats={selectedSeats} onSeatSelect={setSelectedSeats} />
        <BookingSearch />

        <section className="intro-section driver-service-section page-shell" id="driver-service">
          <div className="driver-service__visual">
            <img alt="Professional driver ready to drive your car" src="/driver-service.png" />
          </div>
          <div className="driver-service__body">
            <span className="eyebrow driver-service__eyebrow">ACTIVE DRIVER SERVICE</span>
            <h2>
              Need a Driver
              <br />
              <em>for Your Own Car?</em>
            </h2>
            <p className="driver-service__description">
              Book a professional and verified driver whenever you need one.
              Perfect for your personal car, long trips, or outstation travel.
            </p>
            <div className="driver-service__benefits" aria-label="Driver service benefits">
              <div>
                <ShieldCheck aria-hidden="true" size={32} />
                <span>Verified Drivers</span>
              </div>
              <div>
                <Clock3 aria-hidden="true" size={32} />
                <span><strong>Flexible Hours</strong><small>(Daily / Trip / Monthly)</small></span>
              </div>
              <div>
                <Headphones aria-hidden="true" size={32} />
                <span>24/7 Support</span>
              </div>
            </div>
            <a
              className="driver-service__button"
              href={driverWhatsAppLink ?? '#booking'}
              rel={driverWhatsAppLink ? 'noreferrer' : undefined}
              target={driverWhatsAppLink ? '_blank' : undefined}
            >
              <UserRound aria-hidden="true" size={26} />
              <span>Book an Active Driver</span>
              <ArrowRight aria-hidden="true" size={24} />
            </a>
          </div>
        </section>

        <FeaturedFleet activeSeats={selectedSeats} onSeatSelect={setSelectedSeats} />

        <section className="services-section" id="services">
          <div className="page-shell services-section__inner">
            <div className="section-heading section-heading--split services-heading">
              <div>
                <span className="eyebrow">WHY CHOOSE INFO TOURISM</span>
                <h2>There’s a better way <em>to get there.</em></h2>
              </div>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const serviceWhatsAppLink = getWhatsAppLink(
                  `Hello Info Tourism, I am interested in ${service.title}.`,
                )
                return (
                <a
                  className="service-card"
                  href={serviceWhatsAppLink ?? '#booking'}
                  key={service.title}
                  rel={serviceWhatsAppLink ? 'noreferrer' : undefined}
                  target={serviceWhatsAppLink ? '_blank' : undefined}
                >
                  <img
                    alt=""
                    aria-hidden="true"
                    className="service-card__icon"
                    src={service.image}
                  />
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>
                </a>
                )
              })}
            </div>
          </div>
        </section>

        <section className="testimonial-section" id="reviews">
          <div className="testimonial-section__inner page-shell">
            <span className="testimonial-section__quote-mark" aria-hidden="true">“</span>
            <blockquote>
              A comfortable, well-managed ride from start to finish.
              <em> That is the journey we aim to deliver.</em>
            </blockquote>
            <div className="testimonial-section__attribution">
              <span>PANDA TOURISM</span>
              <span className="testimonial-section__rule" aria-hidden="true" />
              <i>CUSTOMER EXPERIENCE</i>
            </div>
            <div className="testimonial-section__dots" aria-hidden="true">
              <span className="is-active" />
              <span />
              <span />
            </div>
          </div>
        </section>

      </main>
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<HiringPage />} path="/hiring" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
      <Footer />
      <WhatsAppFloating />
    </>
  )
}

export default App
