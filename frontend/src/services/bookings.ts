import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

export interface BookingRequest {
  fullName: string
  mobileNumber: string
  purpose?: string
  pickupLocation?: string
  dropLocation?: string
  email?: string
  tripType?: 'Local' | 'Outstation' | 'Airport transfer' | 'One way'
  pickupDate?: string
  pickupTime?: string
  vehicleCategory?: 'Any vehicle'
  additionalRequirements?: string
}

interface BookingResponse {
  data: {
    bookingId: string
    status: 'Pending'
    message: string
  }
}

interface ApiError {
  error?: {
    message?: string
  }
}

export async function createBooking(request: BookingRequest): Promise<BookingResponse['data']> {
  try {
    const response = await api.post<BookingResponse>('/bookings', request)
    return response.data.data
  } catch (error) {
    if (axios.isAxiosError<ApiError>(error)) {
      const message = error.response?.data.error?.message
      if (message) throw new Error(message)
      if (!error.response) {
        throw new Error('The booking service could not be reached. Please try again shortly.')
      }
      throw new Error('We could not submit your enquiry. Please try again shortly.')
    }
    throw error instanceof Error ? error : new Error('Unable to submit your enquiry.')
  }
}
