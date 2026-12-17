import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        message: 'Please check the submitted information.',
        details: error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      },
    })
    return
  }

  if (error instanceof Error && error.message === 'Invalid query parameters.') {
    response.status(400).json({ error: { message: error.message } })
    return
  }

  console.error(error)
  response.status(500).json({ error: { message: 'An unexpected server error occurred.' } })
}
