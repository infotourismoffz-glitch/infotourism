import { Router } from 'express'
import { createBooking } from '../controllers/bookings.js'
import { asyncHandler } from '../middleware/asyncHandler.js'

export const bookingsRouter = Router()

bookingsRouter.post('/', asyncHandler(createBooking))
