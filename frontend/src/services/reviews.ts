import axios from 'axios'

export const reviewCategories = [
  'Family travel',
  'Airport transfers',
  'Group adventures',
  'Other',
] as const

export type ReviewCategory = (typeof reviewCategories)[number]

export interface Review {
  id: string
  name: string
  rating: number
  category: ReviewCategory
  text: string
  photoUrl?: string
  createdAt: string
}

export interface NewReview {
  name: string
  rating: number
  category: ReviewCategory
  text: string
  photoUrl?: string
}

interface ApiError {
  error?: {
    message?: string
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

function getRequestError(error: unknown, action: string): Error {
  if (axios.isAxiosError<ApiError>(error)) {
    const message = error.response?.data.error?.message
    if (message) return new Error(message)
    if (!error.response) {
      return new Error(`The review service could not be reached. Please try again shortly.`)
    }
    return new Error(`We could not ${action} right now. Please try again shortly.`)
  }
  return error instanceof Error ? error : new Error(`Unable to ${action}.`)
}

export async function getReviews(): Promise<Review[]> {
  try {
    const response = await api.get<{ data: Review[] }>('/reviews')
    return response.data.data
  } catch (error) {
    throw getRequestError(error, 'load reviews')
  }
}

export async function createReview(input: NewReview): Promise<Review> {
  try {
    const response = await api.post<{ data: Review }>('/reviews', input)
    return response.data.data
  } catch (error) {
    throw getRequestError(error, 'submit your review')
  }
}
