import { useState } from 'react'
import type { SubmitEvent } from 'react'
import Input from '../atoms/Input'
import Button from '../atoms/Button'
import './AddTodoForm.css'

interface AddTodoFormProps {
  onAdd: (text: string) => void
}

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = text.trim()
    if (!clean) return
    onAdd(clean)
    setText('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New task..."
      />
      <Button type="submit">Add</Button>
    </form>
  )
}