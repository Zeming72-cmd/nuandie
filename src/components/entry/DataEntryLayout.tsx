import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { useKeyboardHeight } from '../../hooks/useMobile'

interface DataEntryLayoutProps {
    title: string
    subtitle: string
    onClose?: () => void
    children: React.ReactNode // This is the CONTROL area
    supplement?: React.ReactNode
    onSave?: () => void
    saveLabel?: string
    gradientStart?: string // Optional dynamic background color
    showBack?: boolean
    onBack?: () => void
}

export function DataEntryLayout({
    title,
    subtitle,
    onClose,
    children,
    supplement,
    onSave,
    saveLabel = "记录",
    gradientStart = "#F5F4F2",
    showBack,
    onBack
}: DataEntryLayoutProps) {
    const navigate = useNavigate()
    const keyboardHeight = useKeyboardHeight()

    const handleClose = () => {
        if (onClose) onClose()
        else navigate(-1)
    }

    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col bg-[#F5F4F2]"
            style={{
                background: `linear-gradient(180deg, ${gradientStart} 0%, #F5F4F2 40%)`
            }}
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            {/* Header / Nav (+ Safe Area Top) */}
            <div className="px-6 pt-[calc(12px+env(safe-area-inset-top))] pb-2 flex justify-between items-center z-10 shrink-0">
                <button
                    onClick={handleClose}
                    className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-black/5 transition-colors"
                >
                    <X size={24} />
                </button>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--text-tertiary)]">
                    RECORD
                </div>
                <div className="w-8" /> {/* Spacer */}
            </div>

            {/* Scrollable Content Container */}
            <div
                className="flex-1 overflow-y-auto"
                style={{ paddingBottom: Math.max(20, keyboardHeight) }}
            >
                {/* 1. Context (The Question) */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="px-8 mt-4 mb-8 text-center"
                >
                    <h1 className="text-3xl font-serif text-[var(--text-primary)] mb-3 leading-tight tracking-tight">{title}</h1>
                    <p className="text-sm text-[var(--text-secondary)] font-medium opacity-80">{subtitle}</p>
                </motion.section>

                {/* 2. Control (The Input) */}
                <section className="flex flex-col items-center justify-center px-6 relative w-full max-w-md mx-auto min-h-[300px]">
                    {children}
                </section>

                {/* 3. Supplement (The Details) */}
                <section className="px-6 mb-8 min-h-[60px] w-full max-w-md mx-auto">
                    {supplement}
                </section>

                {/* Footer Action - Inside scroll to ensure visibility on small screens, or we can make sticky. 
                    User wanted to be sure they can see it. Let's add extra padding bottom. */}
                <div className="px-8 pb-20 w-full max-w-md mx-auto">
                    <button
                        onClick={onSave}
                        className="w-full h-14 rounded-full bg-[var(--text-primary)] text-white font-bold text-sm tracking-widest shadow-xl shadow-black/5 active:scale-95 transition-all flex items-center justify-center"
                    >
                        {saveLabel}
                    </button>
                </div>
            </div>

            {/* Ambient Noise / Grain (Optional) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        </motion.div>
    )
}
