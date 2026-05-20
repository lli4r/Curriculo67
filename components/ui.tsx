import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'

// ── Button ──────────────────────────────────────────────────────────────────

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 focus-visible:ring-offset-2'

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  const variants = {
    primary:
      'bg-blush-400 text-white hover:bg-blush-500 active:scale-95 shadow-sm hover:shadow-md disabled:bg-blush-200 disabled:cursor-not-allowed',
    secondary:
      'bg-white text-blush-600 border border-blush-200 hover:bg-blush-50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
    danger:
      'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'text-blush-500 hover:bg-blush-50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
  }

  return (
    <button
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

// ── Input ───────────────────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`
        w-full px-4 py-2.5 rounded-xl border text-sm font-medium bg-white
        transition-all duration-150 placeholder:text-slate-300
        ${
          error
            ? 'border-red-300 focus:border-red-400 focus:ring-red-200'
            : 'border-rose-200 focus:border-blush-400 focus:ring-blush-100'
        }
        focus:outline-none focus:ring-2
        disabled:bg-rose-50 disabled:text-slate-400 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    />
  )
)
Input.displayName = 'Input'

// ── Textarea ─────────────────────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className = '', ...props }, ref) => (
    <textarea
      ref={ref}
      className={`
        w-full px-4 py-2.5 rounded-xl border text-sm font-medium bg-white resize-y
        transition-all duration-150 placeholder:text-slate-300
        ${
          error
            ? 'border-red-300 focus:border-red-400 focus:ring-red-200'
            : 'border-rose-200 focus:border-blush-400 focus:ring-blush-100'
        }
        focus:outline-none focus:ring-2
        ${className}
      `}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'

// ── Field (label + error) ────────────────────────────────────────────────────

interface FieldProps {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
  className?: string
}

export function Field({ label, required, error, children, className = '' }: FieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-bold uppercase tracking-widest text-blush-500">
        {label}
        {required && <span className="text-blush-400 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500 font-medium flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  )
}

// ── Tag ──────────────────────────────────────────────────────────────────────

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blush-100 text-blush-700 border border-blush-200">
      {children}
    </span>
  )
}

// ── Card ─────────────────────────────────────────────────────────────────────

export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-rose-100 shadow-sm p-6 ${className}`}
    >
      {children}
    </div>
  )
}

// ── SectionTitle ─────────────────────────────────────────────────────────────

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blush-400 mb-4">
      {children}
    </p>
  )
}
