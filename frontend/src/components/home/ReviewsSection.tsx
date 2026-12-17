import { useEffect, useState } from 'react'
import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getReviews, type Review } from '../../services/reviews'

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    getReviews()
      .then(setReviews)
      .catch((error: unknown) => {
        setLoadError(error instanceof Error ? error.message : 'Unable to load reviews.')
      })
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <section aria-labelledby="reviews-title" className="reviews-section" id="reviews">
      <div className="page-shell">
        <header className="reviews-section__heading">
          <span className="eyebrow">TRAVELLER STORIES</span>
          <h2 id="reviews-title">Journeys worth sharing.</h2>
          <p>Read about the journeys and experiences shared by our travellers.</p>
        </header>

        {loadError && <p className="reviews-section__message" role="alert">{loadError}</p>}
        {isLoading ? (
          <p className="reviews-section__message" role="status">Loading reviews…</p>
        ) : reviews.length > 0 ? (
          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div aria-label={`${review.rating} out of 5 stars`} className="review-card__stars" role="img">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      aria-hidden="true"
                      fill={index < review.rating ? 'currentColor' : 'none'}
                      key={index}
                      size={16}
                    />
                  ))}
                </div>
                <h3>{review.category}</h3>
                <p className="review-card__text">{review.text}</p>
                <div className="review-card__author">
                  <strong>{review.name}</strong>
                  <time dateTime={review.createdAt}>
                    {new Date(review.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </time>
                </div>
              </article>
            ))}
          </div>
        ) : (
          !loadError && (
            <p className="reviews-section__empty">
              No reviews yet. Be the first to share your experience.
            </p>
          )
        )}

        <div className="reviews-section__actions">
          <Link className="review-write-link" to="/write-review">
            Write a review <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
