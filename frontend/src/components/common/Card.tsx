
import type { HTMLAttributes } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement>

export default function Card({
  children,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        bg-app-surface
        border border-app-border
        rounded-card
        shadow-card
        p-6
        ${className}
      `}
    >
      {children}
    </div>
  )
}
