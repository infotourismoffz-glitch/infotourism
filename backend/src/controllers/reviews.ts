import type { Request, Response } from 'express'
import { z } from 'zod'
import { ReviewModel, reviewCategories } from '../models/Review.js'

const reviewInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  rating: z.number().int().min(1).max(5),
  category: z.enum(reviewCategories),
  text: z.string().trim().min(10).max(1000),
  photoUrl: z.string().refine(
    (value) => /^data:image\/(png|jpeg|webp|gif);base64,/.test(value),
    'Please upload a valid image.',
  ).max(4200000).optional(),
})

function serializeReview(review: {
  id: string
  name: string
  rating: number
  category: string
  text: string
  createdAt: Date
  photoUrl?: string | null
}) {
  return {
    id: review.id,
    name: review.name,
    rating: review.rating,
    category: review.category,
    text: review.text,
    photoUrl: review.photoUrl ?? undefined,
    createdAt: review.createdAt.toISOString(),
  }
}

export async function listReviews(_request: Request, response: Response): Promise<void> {
  const reviews = await ReviewModel.find().sort({ createdAt: -1 })
  response.json({ data: reviews.map(serializeReview) })
}

export async function createReview(request: Request, response: Response): Promise<void> {
  const input = reviewInputSchema.parse(request.body)
  const review = await ReviewModel.create(input)
  response.status(201).json({ data: serializeReview(review) })
}
