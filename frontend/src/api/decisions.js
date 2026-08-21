import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 60_000,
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
      const msg = body?.error?.message || `Request failed (${err.response.status})`
      const e = new Error(msg, { cause: err })
      e.status = err.response.status
      e.code = body?.error?.code
      throw e
    }
    if (err.code === 'ECONNABORTED') {
      const e = new Error('Request timed out. The analysis is taking longer than expected.', { cause: err })
      throw e
    }
    if (!err.status) {
      const e = new Error('Network error. Is the backend running on ' + BASE_URL + '?', { cause: err })
      throw e
    }
    throw err
  }
}

export function createDecision(payload) {
  // payload: { input, context?, goals?, constraints? }
  return request(client.post('/decisions', payload))
}

export function getDecisions() {
  return request(client.get('/decisions'))
}

export function getDecisionById(id) {
  return request(client.get(`/decisions/${encodeURIComponent(id)}`))
}

export { BASE_URL }
