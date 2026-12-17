import { Router } from 'express'
import { getCar, listCars } from '../controllers/cars.js'
import { asyncHandler } from '../middleware/asyncHandler.js'

export const carsRouter = Router()

carsRouter.get('/', asyncHandler(listCars))
carsRouter.get('/:id', asyncHandler(getCar))
