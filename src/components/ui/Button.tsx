import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
}

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-hover',
  secondary:
    'bg-primary text-white hover:bg-slate-800',
  outline:
    'border border-border bg-transparent text-primary hover:bg-slate-100',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2
        rounded-lg px-5 py-3 text-sm font-semibold
        transition-colors disabled:cursor-not-allowed
        disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}