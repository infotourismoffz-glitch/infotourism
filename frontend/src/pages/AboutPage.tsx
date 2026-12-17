import {
  ArrowRight,
  CarFront,
  Headphones,
  MapPin,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { getWhatsAppLink } from '../lib/whatsapp'

const aboutWhatsAppLink = getWhatsAppLink('Hello Info Tourism, I would like to know more about your services.')

export function AboutPage() {
  return (
    <main className="about-page">
      <section aria-labelledby="about-title" className="about-section page-shell" id="about">
        <div className="about-section__main">
          <div className="about-section__copy">
            <span className="eyebrow about-section__eyebrow">ABOUT US</span>
            <h1 id="about-title">
              Your Trusted Travel Partner for <em>Every Journey</em>
            </h1>
            <p>
              We are a professional car rental and travel service, committed to providing safe,
              comfortable and reliable transportation for local trips, outstation travel, airport
              transfers, and more.
            </p>
            <p>
              From a quick city ride to a family road trip, we help you find a vehicle that fits
              your plans. Choose from a range of seating options, share your pickup and drop
              locations, and let our team help make your journey easier.
            </p>
            <div aria-label="Our service commitments" className="about-section__features">
              <div>
                <ShieldCheck aria-hidden="true" />
                <span>Verified<br />Drivers</span>
              </div>
              <div>
                <CarFront aria-hidden="true" />
                <span>Well-Maintained<br />Vehicles</span>
              </div>
              <div>
                <Headphones aria-hidden="true" />
                <span>24/7<br />Support</span>
              </div>
            </div>
            <a
              className="about-section__button"
              href={aboutWhatsAppLink ?? '/#booking'}
              rel={aboutWhatsAppLink ? 'noreferrer' : undefined}
              target={aboutWhatsAppLink ? '_blank' : undefined}
            >
              Get in Touch <ArrowRight aria-hidden="true" size={19} />
            </a>
          </div>
          <div className="about-section__visual">
            <img alt="A car ready for a comfortable journey" src="/hero-car.jpg" />
            <div aria-label="Our service highlights" className="about-section__stats">
              <div>
                <CarFront aria-hidden="true" />
                <span><strong>100+</strong><small>Trips Completed</small></span>
              </div>
              <div>
                <UsersRound aria-hidden="true" />
                <span><strong>500+</strong><small>Happy Customers</small></span>
              </div>
              <div>
                <ShieldCheck aria-hidden="true" />
                <span><strong>100%</strong><small>Safe &amp; Reliable</small></span>
              </div>
            </div>
          </div>
        </div>
        <div className="about-section__details">
          <article>
            <span><MapPin aria-hidden="true" /> CITY &amp; AIRPORT</span>
            <h2>Easy trips around town</h2>
            <p>Get to appointments, the airport, or your next stop with a pickup planned around you.</p>
          </article>
          <article>
            <span><UsersRound aria-hidden="true" /> FAMILY &amp; GROUPS</span>
            <h2>Rental for everyone</h2>
            <p>Choose from 5-seater, 7-seater, and larger vehicle options for your group and luggage.</p>
          </article>
          <article>
            <span><ArrowRight aria-hidden="true" /> OUTSTATION</span>
            <h2>Go further together</h2>
            <p>Plan a relaxed outstation journey with a vehicle suited to your route and travel plans.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
