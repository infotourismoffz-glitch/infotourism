import { useState, type FormEvent } from 'react'
import { ArrowRight, UsersRound } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'

interface SeatSelectionProps {
  activeSeats: number
  onSeatSelect: (seats: number) => void
}

const seatOptions = [
  { seats: 5, label: '5 Seater', category: 'Sedan Cars', image: '/fleet-5-seater.png', perKmRate: 13 },
  { seats: 7, label: '7 Seater', category: 'SUV Cars', image: '/fleet-7-seater.png', perKmRate: 16 },
  { seats: 14, label: '14 Seater', category: 'Tempo Traveller', image: '/fleet-14-seater.png', perKmRate: null },
  { seats: 25, label: '25 Seater', category: 'Mini Bus', image: '/fleet-25-seater.png', perKmRate: null },
]

const rentalSeatOptions = seatOptions.filter((option) => option.seats === 5 || option.seats === 7)

export function FleetSeatSelector({ activeSeats, onSeatSelect }: SeatSelectionProps) {
  const [selectedFleetSeat, setSelectedFleetSeat] = useState<number | null>(null)
  const selectedFleetOption = seatOptions.find((option) => option.seats === selectedFleetSeat)

  return (
    <section aria-labelledby="fleet-seat-selector-title" className="fleet-seat-selector">
      <div className="fleet-seat-selector__heading">
        <span className="eyebrow">THE FLEET COLLECTION</span>
        <h2 id="fleet-seat-selector-title">Find your perfect ride.</h2>
        <p>From compact sedans to roomy travellers, choose the space your next journey deserves.</p>
      </div>
      <nav aria-label="Choose a vehicle seating capacity">
        <div className="fleet-seat-selector__inner page-shell">
          {seatOptions.map((option) => (
            <button
              aria-pressed={activeSeats === option.seats}
              className={`fleet-seat-option${activeSeats === option.seats ? ' is-active' : ''}`}
              key={option.seats}
              onClick={() => {
                onSeatSelect(option.seats)
                setSelectedFleetSeat(option.seats)
              }}
              type="button"
            >
              <img alt="" src={option.image} />
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </nav>
      {selectedFleetOption && activeSeats === selectedFleetOption.seats && (
        <div aria-live="polite" className="fleet-seat-summary">
          <img alt={`${selectedFleetOption.label} rental car`} src={selectedFleetOption.image} />
          {selectedFleetOption.perKmRate != null ? (
            <div className="fleet-seat-summary__price">
              <strong>{selectedFleetOption.label}</strong>
              <span>₹{selectedFleetOption.perKmRate} / km</span>
            </div>
          ) : (
            <div className="fleet-seat-summary__price">
              <strong>{selectedFleetOption.label}</strong>
              <a
                className="fleet-seat-summary__contact"
                href={getWhatsAppLink(
                  `Hello Info Tourism, I need a ${selectedFleetOption.label} (${selectedFleetOption.category}) for a trip. Please share availability and pricing.`,
                )}
                rel="noreferrer"
                target="_blank"
              >
                Contact Us <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export function FeaturedFleet({ onSeatSelect }: SeatSelectionProps) {
  const [selectedRentalSeats, setSelectedRentalSeats] = useState<number | null>(null)
  const [renterName, setRenterName] = useState('')
  const [renterPhone, setRenterPhone] = useState('')
  const [hasDrivingLicense, setHasDrivingLicense] = useState('')
  const selectedRentalOption = rentalSeatOptions.find(
    (option) => option.seats === selectedRentalSeats,
  )

  function handleRentalBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedRentalOption) return

    const message = [
      'Hello Info Tourism, I would like to book a rental car.',
      `Vehicle: ${selectedRentalOption.label} (${selectedRentalOption.category})`,
      `Name: ${renterName.trim()}`,
      `Phone number: ${renterPhone.trim()}`,
      `Driving licence: ${hasDrivingLicense || 'Not specified (optional)'}`,
    ].join('\n')
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="fleet-section page-shell" id="fleet">
      <div className="fleet-section__heading">
        <div className="fleet-section__title">
          <span>
            <h2>Rental Cars Available</h2>
            <p>Choose a vehicle for your trip and book in minutes.</p>
          </span>
        </div>
      </div>
      <div className="fleet-category-grid" aria-label="Choose a 5 or 7 seater rental car">
        {rentalSeatOptions.map((option) => (
          <button
            aria-label={`${option.label}, ${option.category}`}
            aria-pressed={selectedRentalSeats === option.seats}
            className={`fleet-category-card${selectedRentalSeats === option.seats ? ' is-active' : ''}`}
            key={option.seats}
            onClick={() => {
              onSeatSelect(option.seats)
              setSelectedRentalSeats(option.seats)
              setRenterName('')
              setRenterPhone('')
              setHasDrivingLicense('')
            }}
            type="button"
          >
            <span className="fleet-category-card__image">
              <img alt="" src={option.image} />
            </span>
            <span className="fleet-category-card__details">
              <UsersRound aria-hidden="true" size={31} />
              <span>
                <strong>{option.label}</strong>
                <small>{option.category}</small>
              </span>
              <span aria-hidden="true" className="fleet-category-card__arrow">
                <ArrowRight size={22} />
              </span>
            </span>
          </button>
        ))}
      </div>
      {selectedRentalOption && (
        <section
          aria-label={`${selectedRentalOption.label} rental details`}
          aria-live="polite"
          className="rental-detail"
        >
          <img
            alt={`${selectedRentalOption.label} rental vehicle`}
            className="rental-detail__image"
            src={selectedRentalOption.image}
          />
          <div className="rental-detail__content">
            <span className="eyebrow">{selectedRentalOption.category}</span>
            <h3>{selectedRentalOption.label}</h3>
          </div>
          <form className="rental-detail__form" onSubmit={handleRentalBooking}>
            <label className="rental-detail__field">
              <span>Your name</span>
              <input
                autoComplete="name"
                maxLength={80}
                minLength={2}
                onChange={(event) => setRenterName(event.target.value)}
                placeholder="Enter your name"
                required
                value={renterName}
              />
            </label>
            <label className="rental-detail__field">
              <span>Phone number</span>
              <input
                autoComplete="tel"
                inputMode="tel"
                maxLength={20}
                onChange={(event) => setRenterPhone(event.target.value)}
                pattern="\+?[0-9\s()-]{8,20}"
                placeholder="Enter your phone number"
                required
                type="tel"
                value={renterPhone}
              />
            </label>
            <label className="rental-detail__field">
              <span>Do you have a driving licence? <small>(Optional)</small></span>
              <select
                onChange={(event) => setHasDrivingLicense(event.target.value)}
                value={hasDrivingLicense}
              >
                <option value="">Prefer not to say</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </label>
            <button className="rental-detail__book" type="submit">
              Book Now <ArrowRight aria-hidden="true" size={18} />
            </button>
          </form>
        </section>
      )}
    </section>
  )
}
