import { useEffect, useRef, useState } from 'react'
import type { FC } from 'react'
import { Button } from '../components/atoms/Button'
import { ErrorMessage } from '../components/molecules/ErrorMessage'
import { JokeCard } from '../components/organisms/JokeCard'
import { AppTemplate } from '../components/templates/AppTemplate'
import { fetchJoke } from '../services/jokeApi'
import type { JokeStatus, TwoPartJoke } from '../types/joke'

export const JokeGeneratorPage: FC = () => {
  const [joke, setJoke] = useState<TwoPartJoke | null>(null)
  const [status, setStatus] = useState<JokeStatus>('idle')
  const [isPunchlineRevealed, setIsPunchlineRevealed] = useState<boolean>(false)
  const abortRef = useRef<AbortController | null>(null)

  // Cancela la petición en curso al desmontar el componente.
  useEffect(() => () => abortRef.current?.abort(), [])

  const handleGetJoke = async (): Promise<void> => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setStatus('loading')
    try {
      const newJoke = await fetchJoke(controller.signal)
      setJoke(newJoke)
      setIsPunchlineRevealed(false)
      setStatus('success')
    } catch (error) {
      if (controller.signal.aborted) return
      console.error(error)
      setJoke(null)
      setStatus('error')
    }
  }

  return (
    <AppTemplate
      title="LOL Generator"
      actions={
        <Button onClick={handleGetJoke} isLoading={status === 'loading'}>
          Get Joke
        </Button>
      }
    >
      {status === 'success' && joke && (
        <JokeCard
          joke={joke}
          isPunchlineRevealed={isPunchlineRevealed}
          onReveal={() => setIsPunchlineRevealed(true)}
        />
      )}
      {status === 'error' && <ErrorMessage />}
    </AppTemplate>
  )
}