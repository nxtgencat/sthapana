/**
 * Simulated network. Every repository awaits this so loading states are real.
 * Failure injection: `?fail=1` in the URL or VITE_FAIL=1.
 */
const FAILURE_FLAG = 'fail'

export function shouldFail(): boolean {
  if (import.meta.env.VITE_FAIL === '1') return true
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  return params.get(FAILURE_FLAG) === '1'
}

export function delay(ms?: number): Promise<void> {
  const base = ms ?? 150 + Math.random() * 350
  return new Promise((resolve) => setTimeout(resolve, base))
}

export async function throughNetwork<T>(payload: () => T | Promise<T>): Promise<T> {
  await delay()
  if (shouldFail()) {
    throw new NetworkError('The studio is not responding. Try again.')
  }
  return payload()
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NetworkError'
  }
}

export class NotFoundError extends Error {
  constructor(message = 'Not found') {
    super(message)
    this.name = 'NotFoundError'
  }
}
