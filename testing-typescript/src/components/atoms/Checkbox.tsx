import type { ChangeEvent } from 'react'
import './Checkbox.css'

interface CheckboxProps {
  checked: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  id?: string
}

export default function Checkbox({ checked, onChange, id }: CheckboxProps) {
  return (
    <input
      id={id}
      type="checkbox"
      className="checkbox"
      checked={checked}
      onChange={onChange}
    />
  )
}