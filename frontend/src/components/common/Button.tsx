
import type { ButtonHTMLAttributes } from 'react'
import { LoaderCircle } from 'lucide-react'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  isLoading?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-hover',

  secondary:
    'bg-white text-text-primary border border-app-border hover:bg-slate-50',

  ghost:
    'bg-transparent text-text-secondary hover:bg-slate-100',

  danger:
    'bg-status-error text-white hover:bg-red-700',
}

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`
        inline-flex items-center justify-center gap-2
        min-h-11 px-4 py-2.5
        rounded-button
        text-sm font-semibold
        transition-colors duration-200
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {isLoading && (
        <LoaderCircle
          className="h-4 w-4 animate-spin"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  )
}
