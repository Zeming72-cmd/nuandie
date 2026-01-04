import { motion } from 'framer-motion'
import { Heart, Calendar, Stethoscope, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

interface CareCardProps {
    type: 'mood' | 'period' | 'symptom' | 'lab'
}

const cardConfig = {
    mood: {
        icon: Heart,
        title: '心情',
        bgColor: '#EBE2E2',
        iconColor: '#D48C95',
        to: '/entry/mood',
    },
    period: {
        icon: Calendar,
        title: '经期',
        bgColor: '#E6E2EB',
        iconColor: '#9F8CB8',
        to: '/entry/period',
    },
    symptom: {
        icon: Stethoscope,
        title: '症状',
        bgColor: '#E2EBE4',
        iconColor: '#8CAFA0',
        to: '/entry/symptom',
    },
    lab: {
        icon: FileText,
        title: '化验',
        bgColor: '#E2E9EB',
        iconColor: '#8C9FA8',
        to: '/entry/lab',
    },
}

function CareCard({ type }: CareCardProps) {
    const config = cardConfig[type]
    const Icon = config.icon

    return (
        <Link to={config.to} className="block group">
            <div
                className="relative overflow-hidden rounded-[var(--radius-card)] p-4 h-[100px] flex flex-col justify-between transition-all duration-300 active:scale-98 border border-[var(--card-border)]"
                style={{
                    backgroundColor: config.bgColor
                }}
            >
                {/* Icon Top Right */}
                <div className="absolute top-4 right-4">
                    <Icon size={24} color={config.iconColor} strokeWidth={2} />
                </div>

                {/* Text Bottom Left */}
                <div className="mt-auto">
                    <h4 className="text-sm font-bold text-[var(--text-ink)] tracking-tight">
                        {config.title}
                    </h4>
                </div>
            </div>
        </Link>
    )
}

export function QuickCareGrid() {
    return (
        <div className="grid grid-cols-2 gap-3 w-full">
            <CareCard type="mood" />
            <CareCard type="period" />
            <CareCard type="symptom" />
            <CareCard type="lab" />
        </div>
    )
}
