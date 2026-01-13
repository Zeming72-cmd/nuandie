import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface MobileHeaderProps {
    title?: string
    back?: boolean
    onBack?: () => void
    action?: ReactNode
    className?: string
    transparent?: boolean
}

export function MobileHeader({
    title,
    back = false,
    onBack,
    action,
    className,
    transparent = false
}: MobileHeaderProps) {
    const navigate = useNavigate()

    const handleBack = () => {
        if (onBack) {
            onBack()
        } else {
            navigate(-1)
        }
    }

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
                transparent ? "bg-transparent" : "bg-[var(--bg-page)]/80 backdrop-blur-md border-b border-black/5",
                className
            )}
        >
            {/* Safe Area Top Spacer handled by padding-top of container or content */}
            <div className="pt-[env(safe-area-inset-top)]">
                <div className="h-[48px] flex items-center justify-between px-2 max-w-[640px] mx-auto">

                    {/* Left: Back Button */}
                    <div className="w-12 flex justify-center">
                        {back && (
                            <button
                                onClick={handleBack}
                                className="w-10 h-10 flex items-center justify-center rounded-full active:bg-black/5 transition-colors"
                            >
                                <ChevronLeft size={26} className="text-[var(--text-primary)]" strokeWidth={2} />
                            </button>
                        )}
                    </div>

                    {/* Center: Title */}
                    <div className="flex-1 flex justify-center">
                        {title && (
                            <h1 className="text-[17px] font-semibold text-[var(--text-primary)] truncate max-w-[200px]">
                                {title}
                            </h1>
                        )}
                    </div>

                    {/* Right: Action */}
                    <div className="w-12 flex justify-center">
                        {action}
                    </div>
                </div>
            </div>
        </header>
    )
}
