import { randomBytes } from 'node:crypto'
import type { Request, Response } from 'express'
import { z } from 'zod'
import { BookingModel } from '../models/Booking.js'
import { carCategories } from '../models/Car.js'

const bookingSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  mobileNumber: z.string().trim().regex(/^\+?[0-9\s()-]{8,20}$/),
  email: z.string().trim().email().max(254).optional(),
  tripType: z.enum(['Local', 'Outstation', 'Airport transfer', 'One way']).optional(),
  pickupLocation: z.string().trim().max(200).optional(),
  dropLocation: z.string().trim().max(200).optional(),
  pickupDate: z.coerce.date().optional(),
  pickupTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
  returnDate: z.coerce.date().optional(),
  vehicleCategory: z.enum([...carCategories, 'Any vehicle']).optional(),
  purpose: z.string().trim().max(500).optional(),
  additionalRequirements: z.string().trim().max(1000).optional(),
})

export async function createBooking(request: Request, response: Response): Promise<void> {
  const input = bookingSchema.parse(request.body)
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  if (input.pickupDate && input.pickupDate < today) {
    response.status(400).json({
      error: { message: 'Pickup date must be in the future.' },
    })
    return
  }
  if (input.returnDate && input.pickupDate && input.returnDate < input.pickupDate) {
    response.status(400).json({
      error: { message: 'Return date cannot be before the pickup date.' },
    })
    return
  }

  const booking = await BookingModel.create({
    bookingId: `AUR-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString('hex').toUpperCase()}`,
    customer: {
      fullName: input.fullName,
      mobileNumber: input.mobileNumber,
      email: input.email,
    },
    tripType: input.tripType,
    pickupLocation: input.pickupLocation,
    dropLocation: input.dropLocation,
    pickupDate: input.pickupDate,
    pickupTime: input.pickupTime,
    returnDate: input.returnDate,
    vehicleCategory: input.vehicleCategory,
    purpose: input.purpose,
    additionalRequirements: input.additionalRequirements,
    status: 'Pending',
  })

  response.status(201).json({
    data: {
      bookingId: booking.bookingId,
      status: booking.status,
      message: 'Your request is pending. Our team will verify availability and pricing before confirming.',
    },
  })
}
