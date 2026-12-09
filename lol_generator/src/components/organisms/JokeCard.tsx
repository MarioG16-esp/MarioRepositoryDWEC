import type { FC } from 'react'
import type { TwoPartJoke } from '../../interfaces/joke.ts'
import { Button } from '../atoms/Button.tsx'
import { Text } from '../atoms/Text.tsx'
import { PunchLine } from '../molecules/PunchLine.tsx'

export interface JokeCardProps {
  joke: TwoPartJoke
  /** Gif URL shown with the punchline; `null` while the punchline is still hidden. */
  gifSrc: string | null
  onReveal: () => void
}

export const JokeCard: FC<JokeCardProps> = ({ joke, gifSrc, onReveal }) => (
  <section aria-live="polite">
    <Text size="lg">{joke.setup}</Text>
    <Button onClick={onReveal}>Reveal Punchline</Button>
    {gifSrc !== null && <PunchLine text={joke.delivery} gifSrc={gifSrc} />}
  </section>
)