import { JOKE_API_URL } from '../../'
import type { JokeApiResponse, TwoPartJoke } from '../interfaces/joke'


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