import type { FC, HTMLAttributes } from 'react'
import './Heading.css'

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3
}

export const Heading: FC<HeadingProps> = ({ level = 1, className, children, ...rest }) => {
  const Tag = `h${level}` as const
  return (
    <Tag className={['heading', `heading--${level}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Tag>
  )
}