import type { FC, HTMLAttributes } from 'react'
import './Text.css'

export type TextSize = 'md' | 'lg'

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize
}

export const Text: FC<TextProps> = ({ size = 'md', className, children, ...rest }) => (
  <p className={['text', `text--${size}`, className].filter(Boolean).join(' ')} {...rest}>
    {children}
  </p>
)