import { useState } from 'react'
import { ImageOff, Star } from 'lucide-react'
import type { Review } from '../../services/reviews'

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string>()
  const photoFailed = failedPhotoUrl === review.photoUrl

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
      {review.photoUrl && !photoFailed ? (
        <div className="review-card__photo-frame">
          <img
            className="review-card__photo"
            src={review.photoUrl}
            alt={`${review.category} review by ${review.name}`}
            loading="lazy"
            onError={() => setFailedPhotoUrl(review.photoUrl)}
          />
        </div>
      ) : review.photoUrl ? (
        <div className="review-card__photo-fallback" role="img" aria-label="Photo unavailable">
          <ImageOff aria-hidden="true" size={22} />
          <span>Photo unavailable</span>
        </div>
      ) : null}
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
