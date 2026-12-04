import type { ErrorRequestHandler, RequestHandler } from 'express'
import type { ZodError } from 'zod'

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields?: Record<string, string>,
  ) {
    super(message)
  }
}

export function validationError(error: ZodError) {
  const fields: Record<string, string> = {}

  for (const issue of error.issues) {
    const key = issue.path.join('.')
    // A path-less issue means the body itself is missing or not an object.
    if (key) fields[key] ??= issue.message
    else fields.form ??= 'Send the reservation details as a JSON object'
  }

  return new ApiError(400, 'validation_error', 'Please check the highlighted fields', fields)
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: { code: 'not_found', message: 'Route not found' } })
}

// Express types the error argument as `any`; body-parser errors are plain objects with a `type`.
function bodyParserErrorType(error: unknown) {
  if (typeof error === 'object' && error !== null && 'type' in error && typeof error.type === 'string') {
    return error.type
  }
  return undefined
}

// Body-parser errors carry a `type`; anything unknown is a 500 with no details leaked.
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ApiError) {
    res.status(error.status).json({
      error: { code: error.code, message: error.message, fields: error.fields },
    })
    return
  }

  const type = bodyParserErrorType(error)

  if (type === 'entity.parse.failed') {
    res.status(400).json({ error: { code: 'invalid_json', message: 'Request body is not valid JSON' } })
    return
  }

  if (type === 'entity.too.large') {
    res.status(413).json({ error: { code: 'payload_too_large', message: 'Request body is too large' } })
    return
  }

  console.error(error)
  res.status(500).json({ error: { code: 'internal_error', message: 'Something went wrong' } })
}
