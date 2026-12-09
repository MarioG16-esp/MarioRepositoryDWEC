import type { JokeApiResponse, TwoPartJoke } from '../interfaces/joke.ts'
import { JOKE_API_URL } from './ApiURL.ts'

/**
 * Fetches a safe, two-part joke from JokeAPI.
 * This is the only place in the app that talks to the network.
 *
 * @throws {Error} on network failure, non-2xx status, API-level error
 *                 or unexpected joke type.
 */
export async function fetchJoke(signal?: AbortSignal): Promise<TwoPartJoke> {
  const response = await fetch(JOKE_API_URL, { signal })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  const data = (await response.json()) as JokeApiResponse

  if (data.error) {
    throw new Error(data.message)
  }
  if (data.type !== 'twopart') {
    throw new Error('Unexpected joke type')
  }

  return data
}