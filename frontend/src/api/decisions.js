import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 120_000,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * Normalize backend response. Backend uses { success, data, error }.
 * Throws an Error with a user-friendly message on failure.
 */
async function request(promise) {
  try {
    const res = await promise
    const body = res.data
    if (body && body.success === false) {
      const err = new Error(body?.error?.message || 'Request failed')
      err.code = body?.error?.code
      err.details = body?.error
      throw err
    }
    return body?.data ?? body
  } catch (err) {
    if (err.response) {
      const body = err.response.data
      const status = err.response.status
      const msg =
        body?.error?.message ||
        (status === 502 || status === 503
          ? 'The backend server is currently spinning up. Please wait a moment.'
          : `Request failed (${status})`)
      const e = new Error(msg, { cause: err })
      e.status = status
      e.code = body?.error?.code
      throw e
    }
    if (err.code === 'ECONNABORTED') {
      const e = new Error(
        'Request timed out. The AI analysis or server cold-start is taking longer than expected.',
        { cause: err }
      )
      throw e
    }
    if (!err.status) {
      const isRender = BASE_URL.includes('onrender.com')
      const msg = isRender
        ? `Network error reaching ${BASE_URL}. The Render free-tier backend is likely waking up from sleep mode.`
        : `Network error. Is the backend running on ${BASE_URL}?`
      const e = new Error(msg, { cause: err })
      throw e
    }
    throw err
  }
}

/**
 * Helper to retry idempotent GET requests up to `retries` times
 * with incremental delay to smooth over Render cold starts.
 */
async function getWithRetry(url, retries = 2, delayMs = 3000) {
  let lastErr
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await request(client.get(url))
    } catch (err) {
      lastErr = err
      // Do not retry 4xx errors (client errors)
      if (err.status && err.status >= 400 && err.status < 500) {
        throw err
      }
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, delayMs * (attempt + 1)))
      }
    }
  }
  throw lastErr
}

export function createDecision(payload) {
  // payload: { input, context?, goals?, constraints? }
  return request(client.post('/decisions', payload))
}

export function getDecisions() {
  return getWithRetry('/decisions', 2, 2500)
}

export function getDecisionById(id) {
  return getWithRetry(`/decisions/${encodeURIComponent(id)}`, 2, 2500)
}

export { BASE_URL }
