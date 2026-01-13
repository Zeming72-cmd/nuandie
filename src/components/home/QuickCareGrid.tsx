import { motion } from 'framer-motion'
import { Heart, Calendar, Stethoscope, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

interface CareCardProps {
    type: 'mood' | 'period' | 'symptom' | 'lab'
}

const cardConfig = {
    mood: {
        icon: Heart,
        title: 'Mood',
        subtitle: '记录心情',
        // Warm Red Brand
        bgClass: 'bg-rose-50',
        borderClass: 'border-rose-100',
        textClass: 'text-rose-900',
        iconClass: 'text-rose-500',
        hoverShadow: 'shadow-rose-100',
        to: '/entry/mood',
    },
    period: {
        icon: Calendar,
        title: 'Period',
        subtitle: '经期助手',
        // Purple Brand
        bgClass: 'bg-purple-50',
        borderClass: 'border-purple-100',
        textClass: 'text-purple-900',
        iconClass: 'text-purple-500',
        hoverShadow: 'shadow-purple-100',
        to: '/entry/period',
    },
    symptom: {
        icon: Stethoscope,
        title: 'Symptom',
        subtitle: '身体信号',
        // Green Brand
        bgClass: 'bg-emerald-50',
        borderClass: 'border-emerald-100',
        textClass: 'text-emerald-900',
        iconClass: 'text-emerald-500',
        hoverShadow: 'shadow-emerald-100',
        to: '/entry/symptom',
    },
    lab: {
        icon: FileText,
        title: 'Lab',
        subtitle: '化验分析',
        // Blue Brand
        bgClass: 'bg-sky-50',
        borderClass: 'border-sky-100',
        textClass: 'text-sky-900',
        iconClass: 'text-sky-500',
        hoverShadow: 'shadow-sky-100',
        to: '/entry/lab',
    },
}

function CareCard({ type }: CareCardProps) {
    const config = cardConfig[type]
    const Icon = config.icon

    return (
        <Link to={config.to} className="block group">
            <motion.div
                className={`relative overflow-hidden rounded-2xl p-5 h-[120px] flex flex-col justify-between transition-all duration-300 border ${config.bgClass} ${config.borderClass}`}
                whileHover={{ y: -4, boxShadow: `0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px inset rgba(255,255,255,0.5)` }}
                whileTap={{ scale: 0.98 }}
            >
                {/* Background Decoration */}
                <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 bg-current ${config.textClass} blur-2xl group-hover:scale-125 transition-transform duration-500`} />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-white/60 backdrop-blur-sm flex items-center justify-center shadow-sm ${config.iconClass} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} strokeWidth={2.5} />
                </div>

                {/* Text */}
                <div className="z-10">
                    <h4 className={`text-lg font-bold ${config.textClass} tracking-tight leading-none mb-1`}>
                        {config.title}
                    </h4>
                    <p className={`text-xs font-medium opacity-60 ${config.textClass}`}>
                        {config.subtitle}
                    </p>
                </div>
            </motion.div>
        </Link>
    )
}

export function QuickCareGrid() {
    return (
        <div className="grid grid-cols-2 gap-4 w-full">
            <CareCard type="mood" />
            <CareCard type="period" />
            <CareCard type="symptom" />
            <CareCard type="lab" />
        </div>
    )
}
