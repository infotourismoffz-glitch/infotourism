import { Schema, model } from 'mongoose'

export const reviewCategories = [
  'Family travel',
  'Airport transfers',
  'Group adventures',
  'Other',
] as const

const reviewSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    category: { type: String, required: true, enum: reviewCategories },
    text: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
    photoUrl: { type: String, trim: true, maxlength: 4200000 },
  },
  { timestamps: true },
)

export const ReviewModel = model('Review', reviewSchema, 'reviews')
