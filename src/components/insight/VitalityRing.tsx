import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface VitalityRingProps {
    score: number
    status: 'stable' | 'fluctuating' | 'needs_attention'
    description: string
}

export function VitalityRing({ score, status, description }: VitalityRingProps) {
    // Color mapping
    const getColor = (s: typeof status) => {
        switch (s) {
            case 'stable': return '#10B981' // Emerald
            case 'fluctuating': return '#F59E0B' // Amber
            case 'needs_attention': return '#F43F5E' // Rose
            default: return '#9CA3AF'
        }
    }

    const color = getColor(status)
    const circumference = 2 * Math.PI * 45 // r=45
    const offset = circumference - (score / 100) * circumference

    return (
        <div className="relative flex flex-col items-center justify-center py-6">
            <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="absolute w-full h-full transform -rotate-90">
                    <circle
                        cx="80"
                        cy="80"
                        r="45"
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        className="opacity-10"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="80"
                        cy="80"
                        r="45"
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>

                {/* Center Text */}
                <div className="flex flex-col items-center">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl font-bold font-mono text-[var(--text-primary)]"
                    >
                        {score}
                    </motion.span>
                    <span className="text-xs uppercase tracking-widest text-[var(--text-tertiary)] mt-1">
                        Vitality
                    </span>
                </div>
            </div>

            {/* Status Badge */}
            <div className="mt-2 text-center">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                    {status === 'stable' && '状态平稳'}
                    {status === 'fluctuating' && '波动注意'}
                    {status === 'needs_attention' && '需关注'}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] px-8">
                    {description}
                </p>
            </div>
        </div>
    )
}
