import { useState, type FormEvent } from 'react'
import { ArrowRight, BriefcaseBusiness, Check, MapPin, Phone, UserRound } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'
import { createBooking } from '../../services/bookings'

export function BookingSearch() {
  const [firstName, setFirstName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [purpose, setPurpose] = useState('')
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropLocation, setDropLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [bookingReference, setBookingReference] = useState('')
  const [whatsappOpened, setWhatsappOpened] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    const whatsappUrl = getWhatsAppLink([
      'Hello Info Tourism, I would like to make a booking enquiry.',
      `Name: ${firstName.trim()}`,
      `Mobile number: ${mobileNumber.trim()}`,
      `Reason: ${purpose.trim() || 'Not provided'}`,
      `Pickup location: ${pickupLocation.trim() || 'Not provided'}`,
      `Drop location: ${dropLocation.trim() || 'Not provided'}`,
    ].join('\n'))
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      setWhatsappOpened(true)
    }
    setLoading(true)

    try {
      const result = await createBooking({
        fullName: firstName.trim(),
        mobileNumber: mobileNumber.trim(),
        purpose: purpose.trim(),
        pickupLocation: pickupLocation.trim(),
        dropLocation: dropLocation.trim(),
      })
      setBookingReference(result.bookingId)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to send your enquiry. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function resetForm() {
    setFirstName('')
    setMobileNumber('')
    setPurpose('')
    setPickupLocation('')
    setDropLocation('')
    setBookingReference('')
    setErrorMessage('')
    setWhatsappOpened(false)
  }

  return (
    <section className="booking-section" id="booking">
      <div className="booking-card page-shell">
        {bookingReference ? (
          <div className="booking-result booking-result--success" role="status">
            <span className="booking-result__icon"><Check size={20} /></span>
            <div>
              <strong>Enquiry received — {bookingReference}</strong>
              <p>
                {whatsappOpened
                  ? 'WhatsApp opened with your details. Send the message there to complete your enquiry.'
                  : 'Our team will confirm vehicle availability and pricing with you.'}
              </p>
            </div>
            <button className="booking-result__reset" onClick={resetForm} type="button">
              Send another enquiry
            </button>
          </div>
        ) : (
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
                <span>Why are you booking? (Optional)</span>
                <span className="booking-search-field__control">
                  <BriefcaseBusiness aria-hidden="true" size={19} />
                  <input
                    maxLength={500}
                    onChange={(event) => setPurpose(event.target.value)}
                    placeholder="Enter your reason"
                    value={purpose}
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
              <button className="booking-submit" disabled={loading} type="submit">
                <span>{loading ? 'Sending enquiry…' : 'Send enquiry'}</span>
                {loading ? <span className="button-spinner" /> : <ArrowRight aria-hidden="true" size={17} />}
              </button>
            </div>
            {errorMessage && <p className="booking-error" role="alert">{errorMessage}</p>}
          </form>
        )}
      </div>
    </section>
  )
}
