import type { ReactNode } from 'react'
import './TodoTemplate.css'

interface TodoTemplateProps {
  header: ReactNode
  form: ReactNode
  children: ReactNode
}

export default function TodoTemplate({
  header,
  form,
  children,
}: TodoTemplateProps) {
  return (
    <div className="todo-template">
      <header className="todo-template__header">{header}</header>

      <section className="todo-template__form">{form}</section>

      <section className="todo-template__content">{children}</section>
    </div>
  )
}