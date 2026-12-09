import type { FC, ReactNode } from 'react'
import { Heading } from '../atoms/Heading'
import './AppTemplate.css'

export interface AppTemplateProps {
  title: string
  /** Main action area (e.g. the "Get Joke" button). */
  actions?: ReactNode
  children?: ReactNode
}

export const AppTemplate: FC<AppTemplateProps> = ({ title, actions, children }) => (
  <main className="app-template">
    <Heading level={1}>{title}</Heading>
    {actions}
    <div className="app-template__content">{children}</div>
  </main>
)