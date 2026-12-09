export interface JokeFlags {
  nsfw: boolean
  religious: boolean
  political: boolean
  racist: boolean
  sexist: boolean
  explicit: boolean
}

interface BaseJoke {
  error: false
  category: string
  flags: JokeFlags
  id: number
  safe: boolean
  lang: string
}

export interface TwoPartJoke extends BaseJoke {
  type: 'twopart'
  setup: string
  delivery: string
}

export interface SingleJoke extends BaseJoke {
  type: 'single'
  joke: string
}

export type Joke = TwoPartJoke | SingleJoke

/** Respuesta de JokeAPI cuando algo falla (`error: true`). */
export interface JokeApiError {
  error: true
  internalError?: boolean
  code?: number
  message: string
  causedBy?: string[]
  additionalInfo?: string
  timestamp?: number
}

export type JokeApiResponse = Joke | JokeApiError

export type JokeStatus = 'idle' | 'loading' | 'success' | 'error'