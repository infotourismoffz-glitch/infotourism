import axios from 'axios'
import type { Car } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

function getRequestError(error: unknown): Error {
  if (axios.isAxiosError<{ error?: { message?: string } }>(error)) {
    const message = error.response?.data?.error?.message
    if (message) return new Error(message)
    if (!error.response) {
      return new Error('The fleet service could not be reached. Please try again shortly.')
    }
    return new Error('We could not load vehicles right now. Please try again shortly.')
  }
  return error instanceof Error ? error : new Error('Unable to load vehicles.')
}

export async function getCars(): Promise<Car[]> {
  try {
    const response = await api.get<{ data: Car[] }>('/cars')
    return response.data.data
  } catch (error) {
    throw getRequestError(error)
  }
}

export async function searchCars(params: { category?: string }): Promise<Car[]> {
  try {
    const response = await api.get<{ data: Car[] }>('/cars', { params })
    return response.data.data
  } catch (error) {
    throw getRequestError(error)
  }
}
