import { useState, type FormEvent } from 'react'
import { ArrowRight, MapPin, Phone, UserRound } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'

export function BookingSearch() {
  const [firstName, setFirstName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropLocation, setDropLocation] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const whatsappUrl = getWhatsAppLink([
      'Hello Info Tourism, I would like to make a booking enquiry.',
      `Name: ${firstName.trim()}`,
      `Mobile number: ${mobileNumber.trim()}`,
      `Pickup location: ${pickupLocation.trim() || 'Not provided'}`,
      `Drop location: ${dropLocation.trim() || 'Not provided'}`,
    ].join('\n'))
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="booking-section" id="booking">
      <div className="booking-card page-shell">
        <form className="booking-search-form" onSubmit={handleSubmit}>
          <div className="booking-search-fields">
            <label className="booking-search-field">
              <span>First Name</span>
              <span className="booking-search-field__control">
                <UserRound aria-hidden="true" size={19} />
                <input
                  autoComplete="given-name"
                  maxLength={100}
                  minLength={2}
                  onChange={(event) => setFirstName(event.target.value)}
                  placeholder="Enter your first name"
                  required
                  value={firstName}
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
                  onChange={(event) => setMobileNumber(event.target.value)}
                  pattern="\+?[0-9\s\(\)\-]{8,20}"
                  placeholder="Enter your mobile number"
                  required
                  value={mobileNumber}
                />
              </span>
            </label>
            <label className="booking-search-field">
              <span>Pickup Location</span>
              <span className="booking-search-field__control">
                <MapPin aria-hidden="true" size={19} />
                <input
                  autoComplete="street-address"
                  maxLength={200}
                  onChange={(event) => setPickupLocation(event.target.value)}
                  placeholder="Where should we pick you up?"
                  value={pickupLocation}
                />
              </span>
            </label>
            <label className="booking-search-field">
              <span>Drop Location</span>
              <span className="booking-search-field__control">
                <MapPin aria-hidden="true" size={19} />
                <input
                  maxLength={200}
                  onChange={(event) => setDropLocation(event.target.value)}
                  placeholder="Where are you going?"
                  value={dropLocation}
                />
              </span>
            </label>
            <button className="booking-submit" type="submit">
              <span>Send on WhatsApp</span>
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
