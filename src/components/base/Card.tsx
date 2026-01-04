import type { ReactNode, HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode
    variant?: 'glass' | 'solid' | 'strong'
    padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6'
}

const variantMap = {
    glass: 'glass-card',
    solid: 'glass-card-solid',
    strong: 'glass-card-strong'
}

/**
 * 卡片组件
 * - variant: glass (普通玻璃) | solid (实底) | strong (高模糊玻璃)
 * - padding: none | sm | md | lg
 */
export function Card({
    children,
    variant = 'glass',
    padding = 'md',
    className,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                variantMap[variant],
                paddingMap[padding],
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}
