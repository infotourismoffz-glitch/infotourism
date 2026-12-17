import { useState } from 'react'
import { ArrowRight, CircleCheck, UsersRound } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'

interface SeatSelectionProps {
  activeSeats: number
  onSeatSelect: (seats: number) => void
}

const seatOptions = [
  { seats: 5, label: '5 Seater', category: 'Sedan Cars', image: '/fleet-5-seater.png', dailyRate: 2000, hourlyRate: 100, perKmRate: 13 },
  { seats: 7, label: '7 Seater', category: 'SUV Cars', image: '/fleet-7-seater.png', dailyRate: 2400, hourlyRate: 150, perKmRate: 16 },
  { seats: 14, label: '14 Seater', category: 'Tempo Traveller', image: '/fleet-14-seater.png', dailyRate: null, hourlyRate: null, perKmRate: null },
  { seats: 25, label: '25 Seater', category: 'Mini Bus', image: '/fleet-25-seater.png', dailyRate: null, hourlyRate: null, perKmRate: null },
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
      {selectedFleetOption?.perKmRate != null && activeSeats === selectedFleetOption.seats && (
        <div aria-live="polite" className="fleet-seat-summary">
          <img alt={`${selectedFleetOption.label} rental car`} src={selectedFleetOption.image} />
          <div className="fleet-seat-summary__price">
            <strong>{selectedFleetOption.label}</strong>
            <span>₹{selectedFleetOption.perKmRate} / km</span>
          </div>
          <span aria-hidden="true" className="fleet-seat-summary__divider" />
          <div className="fleet-seat-summary__included">
            <CircleCheck aria-hidden="true" size={28} />
            <span>Includes Toll, Parking &amp; Waiting Charges</span>
          </div>
        </div>
      )}
    </section>
  )
}

export function FeaturedFleet({ activeSeats, onSeatSelect }: SeatSelectionProps) {
  const [selectedRentalSeats, setSelectedRentalSeats] = useState<number | null>(null)
  const selectedRentalOption = rentalSeatOptions.find(
    (option) => option.seats === selectedRentalSeats,
  )
  const rentalWhatsAppLink = selectedRentalOption
    ? getWhatsAppLink(
        `Hello Info Tourism, I would like to enquire about renting a ${selectedRentalOption.label}.`,
      )
    : null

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
            aria-current={activeSeats === option.seats ? 'true' : undefined}
            aria-label={`${option.label}, ${option.category}`}
            aria-pressed={selectedRentalSeats === option.seats}
            className={`fleet-category-card${activeSeats === option.seats ? ' is-active' : ''}`}
            key={option.seats}
            onClick={() => {
              onSeatSelect(option.seats)
              setSelectedRentalSeats(option.seats)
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
            <div className="rental-detail__rates">
              <div>
                <span>24 Hours</span>
                <strong>
                  {selectedRentalOption.dailyRate == null
                    ? 'On request'
                    : `₹${selectedRentalOption.dailyRate.toLocaleString('en-IN')}`}
                </strong>
              </div>
              <div>
                <span>Per Hour</span>
                <strong>
                  {selectedRentalOption.hourlyRate == null
                    ? 'On request'
                    : `₹${selectedRentalOption.hourlyRate.toLocaleString('en-IN')}`}
                </strong>
              </div>
            </div>
            <p className="rental-detail__terms">
              Diesel charges and any damage to the vehicle during the rental period are the renter’s responsibility.
            </p>
          </div>
          <a
            className="rental-detail__book"
            href={rentalWhatsAppLink ?? '#booking'}
            rel={rentalWhatsAppLink ? 'noreferrer' : undefined}
            target={rentalWhatsAppLink ? '_blank' : undefined}
          >
            Book Now <ArrowRight aria-hidden="true" size={18} />
          </a>
        </section>
      )}
    </section>
  )
}
