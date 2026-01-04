import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Button } from './Button'

interface EmptyStateProps {
    icon?: ReactNode
    title: string
    description?: string
    action?: {
        label: string
        onClick: () => void
    }
    className?: string
}

/**
 * 空状态组件
 * - 用于列表为空或无数据时显示
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
    return (
        <div className={cn(
            "flex flex-col items-center justify-center text-center py-12 px-6",
            className
        )}>
            {icon && (
                <div className="w-16 h-16 rounded-full bg-[var(--glass-bg)] flex items-center justify-center mb-4 text-[var(--text-muted)]">
                    {icon}
                </div>
            )}
            <h3 className="text-[var(--text-lg)] font-semibold text-[var(--text)] mb-1">
                {title}
            </h3>
            {description && (
                <p className="text-[var(--text-sm)] text-[var(--text-light)] mb-4 max-w-[240px]">
                    {description}
                </p>
            )}
            {action && (
                <Button variant="primary" size="sm" onClick={action.onClick}>
                    {action.label}
                </Button>
            )}
        </div>
    )
}
