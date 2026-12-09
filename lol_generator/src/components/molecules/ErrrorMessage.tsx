import type { FC } from 'react'
import { Image } from '../atoms/Image.tsx'
import { Text } from '../atoms/Text.tsx'

export interface ErrorMessageProps {
  imageSrc: string
  message?: string
  imageAlt?: string
}

export const ErrorMessage: FC<ErrorMessageProps> = ({
  imageSrc,
  message = "Something went wrong with the connection, it's no joke :(",
  imageAlt = 'no joke :(',
}) => (
  <div role="alert">
    <Text>{message}</Text>
    <Image src={imageSrc} alt={imageAlt} />
  </div>
)