import type { FC, ImgHTMLAttributes } from 'react'
import './Image.css'

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  /** Alt text is required for accessibility. */
  alt: string
}

export const Image: FC<ImageProps> = ({ className, alt, ...rest }) => (
  <img className={['image', className].filter(Boolean).join(' ')} alt={alt} {...rest} />
)