import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface AppShellProps {
    children: ReactNode
    className?: string
    header?: ReactNode
}

/**
 * 应用外壳组件
 * - 最大宽度 420px，居中
 * - 内边距 16px
 * - 底部安全区 96px（避免底栏遮挡）
 */
export function AppShell({ children, className, header }: AppShellProps) {
    return (
        <div className={cn("app-shell", className)}>
            {header && (
                <header className="mb-6">
                    {header}
                </header>
            )}
            <main>{children}</main>
        </div>
    )
}
