import { Schema, model } from 'mongoose'

export const carCategories = [
  'Hatchback',
  'Sedan',
  'SUV',
  'MUV',
  'Luxury Cars',
  'Tempo Traveller',
  'Mini Bus',
] as const

const carSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    registrationNumber: { type: String, required: true, trim: true, select: false },
    images: { type: [String], default: [] },
    category: { type: String, enum: carCategories, required: true, index: true },
    seatingCapacity: { type: Number, min: 1, required: true, index: true },
    fuelType: { type: String, enum: ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'], required: true },
    transmission: { type: String, enum: ['Manual', 'Automatic'], required: true },
    acType: { type: String, enum: ['AC', 'Non-AC'], required: true },
    perKmRate: { type: Number, min: 0, required: true },
    driverBata: { type: Number, min: 0, default: 0 },
    minimumKm: { type: Number, min: 0, default: 0 },
    dailyRentalPrice: { type: Number, min: 0 },
    availabilityStatus: {
      type: String,
      enum: ['available', 'unavailable', 'maintenance'],
      default: 'available',
      index: true,
    },
    description: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
)

export const CarModel = model('Car', carSchema)
