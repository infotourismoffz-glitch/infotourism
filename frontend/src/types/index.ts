export interface Car {
  id: string
  name: string
  brand: string
  category: string
  images: string[]
  seatingCapacity: number
  fuelType: string
  transmission: string
  dailyRentalPrice?: number
  availabilityStatus: 'available' | 'unavailable' | 'maintenance'
}
