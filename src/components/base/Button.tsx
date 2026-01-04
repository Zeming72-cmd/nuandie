import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children?: ReactNode
    variant?: 'primary' | 'secondary' | 'ghost' | 'icon'
    size?: 'sm' | 'md' | 'lg'
    'aria-label'?: string
}

/**
 * 按钮组件
 * - 最小触控区域 44px
 * - 必须有 children 或 aria-label
 * - variants: primary | secondary | ghost | icon
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, variant = 'primary', size = 'md', className, ...props }, ref) => {
        // 如果是 icon 按钮且没有 aria-label，控制台警告
        if (variant === 'icon' && !props['aria-label'] && !children) {
            console.warn('Button[icon]: 需要提供 aria-label 或 children 以确保无障碍')
        }

        const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none'

        const variantStyles = {
            primary: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] shadow-sm',
            secondary: 'bg-[var(--secondary)] text-white hover:opacity-90',
            ghost: 'bg-transparent hover:bg-black/5 text-[var(--text)]',
            icon: 'bg-transparent hover:bg-black/5 text-[var(--text-light)] rounded-full'
        }

        const sizeStyles = {
            sm: 'h-9 min-w-[36px] px-3 text-[var(--text-sm)] rounded-lg',
            md: 'h-11 min-w-[44px] px-4 text-[var(--text-base)] rounded-xl',
            lg: 'h-12 min-w-[48px] px-6 text-[var(--text-lg)] rounded-xl'
        }

        // Icon 按钮强制正方形且最小 44px
        const iconSizeStyles = 'w-11 h-11 min-w-[44px] min-h-[44px] p-0'

        return (
            <button
                ref={ref}
                className={cn(
                    baseStyles,
                    variantStyles[variant],
                    variant === 'icon' ? iconSizeStyles : sizeStyles[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        )
    }
)

Button.displayName = 'Button'
