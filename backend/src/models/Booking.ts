import { Schema, model } from 'mongoose'
import { carCategories } from './Car.js'

const bookingSchema = new Schema(
  {
    bookingId: { type: String, required: true, unique: true, index: true },
    car: { type: Schema.Types.ObjectId, ref: 'Car' },
    customer: {
      fullName: { type: String, required: true, trim: true },
      mobileNumber: { type: String, required: true, trim: true },
      email: { type: String, trim: true, lowercase: true },
    },
    tripType: { type: String, enum: ['Local', 'Outstation', 'Airport transfer', 'One way'] },
    pickupLocation: { type: String, trim: true },
    dropLocation: { type: String, trim: true },
    pickupDate: { type: Date },
    pickupTime: { type: String },
    returnDate: { type: Date },
    vehicleCategory: { type: String, enum: [...carCategories, 'Any vehicle'] },
    purpose: { type: String, trim: true, maxlength: 500 },
    additionalRequirements: { type: String, trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Assigned', 'Completed', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
  },
  { timestamps: true },
)

export const BookingModel = model('Booking', bookingSchema)
