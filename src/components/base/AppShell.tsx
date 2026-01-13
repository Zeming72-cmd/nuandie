import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface AppShellProps {
    children: ReactNode
    className?: string
    header?: ReactNode
}

/**
 * 应用外壳组件 (Mobile Optimized)
 * - 最大宽度 640px (Mobile standard)
 * - 底部避让: Nav Height (56px) + Safe Area + Spacing
 */
export function AppShell({ children, className, header }: AppShellProps) {
    return (
        <div className="min-h-screen bg-[var(--bg-page)] flex justify-center">
            <div className={cn(
                "w-full max-w-[640px] relative bg-[var(--bg-page)] min-h-screen",
                // Padding Bottom: Nav (56) + Safe Area + Extra Space (20)
                "pb-[calc(56px+env(safe-area-inset-bottom)+20px)]",
                className
            )}>
                {header && (
                    <header className="mb-4">
                        {header}
                    </header>
                )}
                <main className="px-5">{children}</main>
            </div>
        </div>
    )
}
