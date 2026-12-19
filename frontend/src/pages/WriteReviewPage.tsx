import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Camera, ImagePlus, Star, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  createReview,
  reviewCategories,
  type ReviewCategory,
} from '../services/reviews'

const MAX_PHOTO_SIZE = 3 * 1024 * 1024

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

function loadImage(sourceUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Unable to load image'))
    image.src = sourceUrl
  })
}

function canvasToBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => blob ? resolve(blob) : reject(new Error('Unable to compress image')),
      'image/jpeg',
      quality,
    )
  })
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function compressPhoto(sourceUrl: string): Promise<string> {
  const image = await loadImage(sourceUrl)
  const maxDimension = 2400
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight))
  let width = Math.max(1, Math.round(image.naturalWidth * scale))
  let height = Math.max(1, Math.round(image.naturalHeight * scale))
  let quality = 0.88

  while (true) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas is unavailable')

    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, width, height)
    context.drawImage(image, 0, 0, width, height)

    const blob = await canvasToBlob(canvas, quality)
    if (blob.size <= MAX_PHOTO_SIZE || (width <= 640 && quality <= 0.55)) {
      return blobToDataUrl(blob)
    }

    if (quality > 0.55) {
      quality -= 0.12
    } else {
      width = Math.round(width * 0.82)
      height = Math.round(height * 0.82)
      quality = 0.72
    }
  }
}

export function WriteReviewPage() {
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<ReviewCategory | ''>('')
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [photo, setPhoto] = useState('')
  const uploadInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    setSubmitError('')

    if (!file) {
      return
    }
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!supportedTypes.includes(file.type)) {
      setSubmitError('Please upload a JPG, PNG, WEBP, or GIF image.')
      event.target.value = ''
      return
    }
    if (file.size > 3 * 1024 * 1024) {
      setSubmitError('Please choose an image smaller than 3 MB.')
      event.target.value = ''
      return
    }

    try {
      const sourceUrl = await readFileAsDataUrl(file)
      const compressed = await compressPhoto(sourceUrl)
      setPhoto(compressed)
    } catch {
      setSubmitError('Unable to process this image. Please choose another photo.')
      event.target.value = ''
    }
  }

  function removePhoto() {
    setPhoto('')
    if (uploadInputRef.current) uploadInputRef.current.value = ''
    if (cameraInputRef.current) cameraInputRef.current.value = ''
  }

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
        photoUrl: photo || undefined,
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
            <div className="review-form__photo review-form__field--full">
              <span className="review-form__photo-title">
                Photo <small>(optional)</small>
              </span>
              <div className="review-form__photo-actions">
                <label className="review-form__photo-label" htmlFor="review-photo-upload">
                  <ImagePlus aria-hidden="true" size={18} />
                  <span>Upload photo</span>
                </label>
                <label className="review-form__photo-label" htmlFor="review-photo-camera">
                  <Camera aria-hidden="true" size={18} />
                  <span>Take the photo</span>
                </label>
              </div>
              <input
                accept="image/jpeg,image/png,image/webp,image/gif"
                id="review-photo-upload"
                onChange={handlePhotoChange}
                ref={uploadInputRef}
                type="file"
              />
              <input
                accept="image/jpeg,image/png,image/webp,image/gif"
                capture="environment"
                id="review-photo-camera"
                onChange={handlePhotoChange}
                ref={cameraInputRef}
                type="file"
              />
              {photo && (
                <div className="review-form__photo-preview">
                  <img alt="Review photo preview" src={photo} />
                  <button
                    aria-label="Remove uploaded photo"
                    onClick={removePhoto}
                    type="button"
                  >
                    <X aria-hidden="true" size={16} />
                  </button>
                </div>
              )}
            </div>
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
