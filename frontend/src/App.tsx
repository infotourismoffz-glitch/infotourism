import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Headphones,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { FeaturedFleet, FleetSeatSelector } from './components/home/FeaturedFleet'
import { BookingSearch } from './components/home/BookingSearch'
import { ReviewsSection } from './components/home/ReviewsSection'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { WhatsAppFloating } from './components/layout/WhatsAppFloating'
import { services } from './content/homepage'
import { getWhatsAppLink } from './lib/whatsapp'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HiringPage } from './pages/HiringPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { WriteReviewPage } from './pages/WriteReviewPage'

function RouteScrollManager() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo(0, 0)
  }, [hash, pathname])

  return null
}

function HomePage() {
  const [selectedSeats, setSelectedSeats] = useState(5)
  const rideWhatsAppLink = getWhatsAppLink(
    `Hello Info Tourism, I would like to book a ${selectedSeats}-seater ride. Please share availability and pricing.`,
  )

  return (
    <>
      <main>
        <section className="hero" id="home">
          <picture className="hero__picture">
            <source media="(max-width: 760px)" srcSet="/home-banner-mobile.png" />
            <img
              alt="The art of driving. Book your ride or call emergency booking at 8675466463. A car drives along a mountain road."
              className="hero__image"
              src="/home-banner-requested.png"
            />
          </picture>
          <a
            aria-label="Book your ride on WhatsApp"
            className="hero__banner-link hero__banner-link--book"
            href={rideWhatsAppLink}
            rel="noreferrer"
            target="_blank"
          />
          <a
            aria-label="Emergency booking phone number 8675466463"
            className="hero__emergency-link"
            href="tel:8675466463"
          >
            <Phone aria-hidden="true" size={15} />
            <span>Ph no: 8675466463</span>
          </a>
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
                discover the right vehicle for every adventure with Info Tourism.
              </p>
              <div className="hero__actions">
                <a
                  className="button button--gold"
                  href={rideWhatsAppLink}
                  rel="noreferrer"
                  target="_blank"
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
            <form
              className="driver-service__form"
              onSubmit={(event) => {
                event.preventDefault()
                const formData = new FormData(event.currentTarget)
                const name = String(formData.get('name') ?? '').trim()
                const mobileNumber = String(formData.get('mobileNumber') ?? '').trim()
                const whatsappUrl = getWhatsAppLink([
                  'Hello Info Tourism, I am interested in booking an active driver for my car.',
                  `Name: ${name}`,
                  `Mobile number: ${mobileNumber}`,
                  'Please share availability, rates, and the details needed to book.',
                ].join('\n'))
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
              }}
            >
              <label className="booking-search-field">
                <span>Your Name</span>
                <span className="booking-search-field__control">
                  <UserRound aria-hidden="true" size={19} />
                  <input
                    autoComplete="name"
                    maxLength={100}
                    minLength={2}
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </span>
              </label>
              <label className="booking-search-field">
                <span>Mobile Number</span>
                <span className="booking-search-field__control">
                  <Phone aria-hidden="true" size={19} />
                  <input
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={20}
                    name="mobileNumber"
                    pattern="\+?[0-9\s()-]{8,20}"
                    placeholder="Enter your mobile number"
                    required
                  />
                </span>
              </label>
              <button className="driver-service__button" type="submit">
                <UserRound aria-hidden="true" size={26} />
                <span>Book an Active Driver</span>
                <ArrowRight aria-hidden="true" size={24} />
              </button>
            </form>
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
                  `Hello Info Tourism, I am interested in ${service.title}. ${service.description} Please share more details and pricing.`,
                )
                return (
                <a
                  className="service-card"
                  href={serviceWhatsAppLink}
                  key={service.title}
                  rel="noreferrer"
                  target="_blank"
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

        <ReviewsSection />
      </main>
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <RouteScrollManager />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<HiringPage />} path="/hiring" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<ReviewsPage />} path="/reviews" />
        <Route element={<WriteReviewPage />} path="/write-review" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
      <Footer />
      <WhatsAppFloating />
    </>
  )
}

export default App
