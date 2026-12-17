import type { Request, Response } from 'express'
import { z } from 'zod'
import { CarModel } from '../models/Car.js'

const querySchema = z.object({
  category: z.string().optional(),
  fuelType: z.string().optional(),
  minSeats: z.coerce.number().int().min(1).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  availability: z.enum(['available', 'unavailable', 'maintenance']).default('available'),
  limit: z.coerce.number().int().min(1).max(100).default(30),
})

export async function listCars(request: Request, response: Response): Promise<void> {
  const parsed = querySchema.safeParse(request.query)
  if (!parsed.success) {
    response.status(400).json({
      error: {
        message: 'Invalid query parameters.',
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      },
    })
    return
  }

  const { category, fuelType, minSeats, maxPrice, availability, limit } = parsed.data
  const filter: Record<string, unknown> = {}
  if (category) filter.category = category
  if (fuelType) filter.fuelType = fuelType
  if (minSeats) filter.seatingCapacity = { $gte: minSeats }
  if (maxPrice !== undefined) filter.dailyRentalPrice = { $lte: maxPrice }
  filter.availabilityStatus = availability

  const cars = await CarModel.find(filter)
    .select('-registrationNumber')
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean()

  response.json({
    data: cars.map((car) => ({
      id: car._id.toString(),
      name: car.name,
      brand: car.brand,
      model: car.model,
      category: car.category,
      images: car.images,
      seatingCapacity: car.seatingCapacity,
      fuelType: car.fuelType,
      transmission: car.transmission,
      acType: car.acType,
      perKmRate: car.perKmRate,
      dailyRentalPrice: car.dailyRentalPrice,
      availabilityStatus: car.availabilityStatus,
      description: car.description,
    })),
  })
}

export async function getCar(request: Request, response: Response): Promise<void> {
  const car = await CarModel.findById(request.params.id)
    .select('-registrationNumber')
    .lean()

  if (!car) {
    response.status(404).json({ error: { message: 'Vehicle not found.' } })
    return
  }

  response.json({
    data: {
      id: car._id.toString(),
      name: car.name,
      brand: car.brand,
      model: car.model,
      category: car.category,
      images: car.images,
      seatingCapacity: car.seatingCapacity,
      fuelType: car.fuelType,
      transmission: car.transmission,
      acType: car.acType,
      perKmRate: car.perKmRate,
      dailyRentalPrice: car.dailyRentalPrice,
      availabilityStatus: car.availabilityStatus,
      description: car.description,
    },
  })
}
