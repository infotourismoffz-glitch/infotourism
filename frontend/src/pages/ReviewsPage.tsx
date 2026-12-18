import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ReviewCard } from '../components/reviews/ReviewCard'
import { getReviews, type Review } from '../services/reviews'

export function ReviewsPage() {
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
    <main className="all-reviews-page">
      <div className="page-shell">
        <Link className="all-reviews-page__back" to="/#reviews">
          <ArrowLeft aria-hidden="true" size={16} /> Back to home
        </Link>
        <header className="reviews-section__heading">
          <span className="eyebrow">TRAVELLER STORIES</span>
          <h1>All traveller reviews.</h1>
          <p>Every journey and experience shared by our travellers.</p>
        </header>

        <div className="reviews-section__actions reviews-section__actions--write">
          <Link className="review-write-link" to="/write-review">
            Write a review
          </Link>
        </div>

        {loadError && <p className="reviews-section__message" role="alert">{loadError}</p>}
        {isLoading ? (
          <p className="reviews-section__message" role="status">Loading reviews…</p>
        ) : reviews.length > 0 ? (
          <div className="reviews-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          !loadError && (
            <p className="reviews-section__empty">
              No reviews yet. Be the first to share your experience.
            </p>
          )
        )}

      </div>
    </main>
  )
}
