import { motion } from 'framer-motion'
import { Calendar, User, Clock } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'

export function StatusDashboard() {
    const { nextDoctorVisit } = useAppStore()

    const getGreeting = () => {
        const hour = new Date().getHours()
        if (hour < 12) return "Good Morning"
        if (hour < 18) return "Good Afternoon"
        return "Good Evening"
    }

    const getDaysUntilVisit = () => {
        if (!nextDoctorVisit) return 0
        const today = new Date()
        const doctorDate = new Date(nextDoctorVisit)
        const diffTime = doctorDate.getTime() - today.getTime()
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return days > 0 ? days : 0
    }

    const days = getDaysUntilVisit()

    const cardStyle = "bg-[var(--card-glass)] border border-[var(--card-border)] rounded-[var(--radius-card)] p-4 shadow-[var(--card-shadow)] flex flex-col justify-between"
    const labelStyle = "text-[10px] uppercase tracking-wider text-[var(--text-sub)] font-semibold mb-1"
    const valueStyle = "text-[var(--text-ink)] font-medium text-sm leading-snug"

    return (
        <div className="grid grid-cols-2 gap-3 w-full">
            {/* 1. Context / Mood */}
            <motion.div className={`${cardStyle} col-span-1 h-24`}>
                <div>
                    <div className="flex items-center gap-1.5 mb-2">
                        <Clock size={12} className="text-[var(--text-pencil)]" />
                        <span className={labelStyle} style={{ marginBottom: 0 }}>TIME</span>
                    </div>
                    <p className={valueStyle}>{getGreeting()}</p>
                    <p className="text-[var(--text-pencil)] text-xs mt-0.5">Focus on healing.</p>
                </div>
            </motion.div>

            {/* 2. Timeline / Future */}
            <motion.div className={`${cardStyle} col-span-1 h-24`}>
                <div>
                    <div className="flex items-center gap-1.5 mb-2">
                        <Calendar size={12} className="text-[var(--text-pencil)]" />
                        <span className={labelStyle} style={{ marginBottom: 0 }}>VISIT</span>
                    </div>
                    <p className={valueStyle}>Next Checkup</p>
                    <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-serif text-[var(--text-ink)]">{days}</span>
                        <span className="text-[var(--text-pencil)] text-xs">Days left</span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
