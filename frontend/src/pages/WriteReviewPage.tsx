import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  createReview,
  reviewCategories,
  type ReviewCategory,
} from '../services/reviews'

export function WriteReviewPage() {
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<ReviewCategory | ''>('')
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')

    if (rating === 0) {
      setSubmitError('Please choose a star rating.')
      return
    }
    if (!category) {
      setSubmitError('Please choose a journey type.')
      return
    }

    setIsSubmitting(true)
    try {
      await createReview({
        name: name.trim(),
        category,
        rating,
        text: text.trim(),
      })
      navigate('/#reviews')
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to submit your review.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="write-review-page">
      <div className="page-shell write-review-page__inner">
        <Link className="write-review-page__back" to="/#reviews">
          <ArrowLeft aria-hidden="true" size={16} /> Back to reviews
        </Link>
        <section aria-labelledby="write-review-title" className="review-form-card">
          <div className="review-form-card__heading">
            <span className="eyebrow">YOUR STORY</span>
            <h1 id="write-review-title">Write a review</h1>
            <p>Your name and review will be visible to visitors after you submit.</p>
          </div>
          <form className="review-form" onSubmit={handleSubmit}>
            <label className="review-form__field">
              <span>Your name</span>
              <input
                autoComplete="name"
                maxLength={80}
                minLength={2}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                required
                value={name}
              />
            </label>
            <label className="review-form__field">
              <span>Journey type</span>
              <select
                onChange={(event) => {
                  const selectedCategory = reviewCategories.find(
                    (reviewCategory) => reviewCategory === event.target.value,
                  )
                  setCategory(selectedCategory ?? '')
                }}
                required
                value={category}
              >
                <option disabled value="">Choose a journey</option>
                {reviewCategories.map((reviewCategory) => (
                  <option key={reviewCategory} value={reviewCategory}>{reviewCategory}</option>
                ))}
              </select>
            </label>
            <fieldset className="review-form__rating">
              <legend>Your rating</legend>
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1
                return (
                  <button
                    aria-label={`${value} star${value === 1 ? '' : 's'}`}
                    aria-pressed={rating === value}
                    className={value <= rating ? 'is-selected' : ''}
                    key={value}
                    onClick={() => setRating(value)}
                    type="button"
                  >
                    <Star aria-hidden="true" fill={value <= rating ? 'currentColor' : 'none'} size={24} />
                  </button>
                )
              })}
            </fieldset>
            <label className="review-form__field review-form__field--full">
              <span>Your review</span>
              <textarea
                maxLength={1000}
                minLength={10}
                onChange={(event) => setText(event.target.value)}
                placeholder="Tell us about your journey..."
                required
                rows={4}
                value={text}
              />
            </label>
            <button className="review-form__submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Submitting…' : 'Submit review'}
              {!isSubmitting && <ArrowRight aria-hidden="true" size={17} />}
            </button>
            {submitError && <p className="review-form__error" role="alert">{submitError}</p>}
          </form>
        </section>
      </div>
    </main>
  )
}
