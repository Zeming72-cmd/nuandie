import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

/**
 * 输入框组件
 * - 最小高度 44px
 * - 内置 label 和 error 状态
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-[var(--text-sm)] font-medium text-[var(--text)] mb-1.5"
                    >
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={cn(
                        'w-full h-11 min-h-[44px] px-4',
                        'bg-white/60 border border-[var(--glass-border)]',
                        'rounded-[var(--radius-lg)]',
                        'text-[var(--text-base)] text-[var(--text)]',
                        'placeholder:text-[var(--text-muted)]',
                        'focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]',
                        'transition-all duration-200',
                        error && 'border-red-400 focus:ring-red-200',
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className="mt-1.5 text-[var(--text-sm)] text-red-500">{error}</p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'
