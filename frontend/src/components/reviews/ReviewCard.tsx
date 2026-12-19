import { Star } from 'lucide-react'
import type { Review } from '../../services/reviews'

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="review-card">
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
      {review.photoUrl && (
        <img className="review-card__photo" src={review.photoUrl} alt={`${review.category} review`} />
      )}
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
  )
}
