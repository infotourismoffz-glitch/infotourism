import rateLimit from 'express-rate-limit'
import { Router } from 'express'
import { createReview, listReviews } from '../controllers/reviews.js'
import { asyncHandler } from '../middleware/asyncHandler.js'

export const reviewsRouter = Router()

const reviewSubmissionLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
})

reviewsRouter.get('/', asyncHandler(listReviews))
reviewsRouter.post('/', reviewSubmissionLimit, asyncHandler(createReview))
