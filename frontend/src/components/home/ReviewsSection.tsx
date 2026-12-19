import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ReviewCard } from '../reviews/ReviewCard'
import { getReviews, type Review } from '../../services/reviews'

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [reviewPage, setReviewPage] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reviewsPerPage, setReviewsPerPage] = useState(() =>
    typeof window === 'undefined' ? 2 : window.matchMedia('(max-width: 760px)').matches ? 1 : 2,
  )
  const pageCount = Math.ceil(reviews.length / reviewsPerPage)

  useEffect(() => {
    getReviews()
      .then(setReviews)
      .catch((error: unknown) => {
        setLoadError(error instanceof Error ? error.message : 'Unable to load reviews.')
      })
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 760px)')
    const handleChange = () => {
      setReviewsPerPage(mediaQuery.matches ? 1 : 2)
      setReviewPage(0)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return (
    <section aria-labelledby="reviews-title" className="reviews-section" id="reviews">
      <div className="page-shell">
        <header className="reviews-section__heading">
          <span className="eyebrow">TRAVELLER STORIES</span>
          <h2 id="reviews-title">Journeys worth sharing.</h2>
          <p>Read about the journeys and experiences shared by our travellers.</p>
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
          <div className="reviews-carousel">
            <div aria-live="polite" className="reviews-grid reviews-grid--preview">
              {reviews.slice(reviewPage * reviewsPerPage, (reviewPage + 1) * reviewsPerPage).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            {pageCount > 1 && (
              <div aria-label="Review pages" className="reviews-carousel__controls">
                <button
                  aria-label="Show previous reviews"
                  disabled={reviewPage === 0}
                  onClick={() => setReviewPage((page) => page - 1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden="true" size={19} />
                </button>
                <button
                  aria-label="Show next reviews"
                  disabled={reviewPage === pageCount - 1}
                  onClick={() => setReviewPage((page) => page + 1)}
                  type="button"
                >
                  <ChevronRight aria-hidden="true" size={19} />
                </button>
              </div>
            )}
            <div className="reviews-carousel__footer">
              {pageCount > 1 && (
                <span aria-label={`Page ${reviewPage + 1} of ${pageCount}`}>
                  {reviewPage + 1} / {pageCount}
                </span>
              )}
              <Link className="review-write-link review-write-link--all" to="/reviews">
                See all reviews
              </Link>
            </div>
          </div>
        ) : (
          !loadError && (
            <p className="reviews-section__empty">
              No reviews yet. Be the first to share your experience.
            </p>
          )
        )}

      </div>
    </section>
  )
}
