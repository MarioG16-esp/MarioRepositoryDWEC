import type { ButtonHTMLAttributes, FC } from 'react'
import './Button.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Shows a busy state and disables the button. */
  isLoading?: boolean
}

export const Button: FC<ButtonProps> = ({
  isLoading = false,
  disabled,
  className,
  type = 'button',
  children,
  ...rest
}) => (
  <button
    type={type}
    className={['button', className].filter(Boolean).join(' ')}
    disabled={disabled || isLoading}
    aria-busy={isLoading}
    {...rest}
  >
    {children}
  </button>
)