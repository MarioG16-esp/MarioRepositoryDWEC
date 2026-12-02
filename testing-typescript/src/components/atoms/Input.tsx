import type { ChangeEvent } from 'react'
import './Input.css'

interface InputProps {
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
}

export default function Input({ value, onChange, placeholder }: InputProps) {
  return (
    <input
      type="text"
      className="input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  )
}