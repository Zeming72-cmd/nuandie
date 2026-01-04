import { motion } from 'framer-motion'
import { ArrowUp, ArrowDown, Minus } from 'lucide-react'

interface LabTrendCardProps {
    name: string
    value: number
    unit: string
    min: number
    max: number
    prevValue?: number
}

export function LabTrendCard({ name, value, unit, min, max, prevValue }: LabTrendCardProps) {
    // Calculate position percent (clamped 0-100)
    // Range maps to 10% - 90% of bar to ensure markers are visible
    const range = max - min
    // Normalized position relative to Total View Range (e.g., 0 to Max*1.5)
    // Let's use a simple approach: Min is at 25%, Max is at 75%
    // value position = 25 + (val - min)/range * 50

    // Better logic: Let the bar represent 0 to Max*2? 
    // Standard lab bars usually center the "Normal Range".
    // 0% .... [ MIN ... MAX ] ... 100%
    // Let the "Normal Range" be the middle 50% of the visual bar.

    const getPercent = (v: number) => {
        if (v < min) {
            // 0 - 25% zone
            return Math.max(0, (v / min) * 25)
        } else if (v > max) {
            // 75 - 100% zone
            const over = v - max
            // Cap visual at some reasonable upper bound (e.g. 2x max)
            return Math.min(100, 75 + (over / max) * 25)
        } else {
            // 25 - 75% zone
            const p = (v - min) / range
            return 25 + p * 50
        }
    }

    const currentPos = getPercent(value)

    const getStatus = () => {
        if (value < min) return { text: 'Low', color: 'text-amber-500', bar: 'bg-amber-500' }
        if (value > max) return { text: 'High', color: 'text-rose-500', bar: 'bg-rose-500' }
        return { text: 'Normal', color: 'text-emerald-500', bar: 'bg-emerald-500' }
    }
    const status = getStatus()

    return (
        <div className="bg-white/60 backdrop-blur-md border border-white/60 rounded-2xl p-4 flex-shrink-0 w-40 snap-start shadow-sm">
            <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[var(--text-secondary)]">{name}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white ${status.color}`}>
                    {status.text}
                </span>
            </div>

            <div className="text-2xl font-mono font-bold text-[var(--text-primary)] mb-1">
                {value} <span className="text-[10px] text-[var(--text-tertiary)] font-normal">{unit}</span>
            </div>

            {/* Trend */}
            <div className="flex items-center gap-1 mb-4 h-4">
                {prevValue ? (
                    <>
                        {value > prevValue ? <ArrowUp size={12} className="text-rose-400" /> :
                            value < prevValue ? <ArrowDown size={12} className="text-emerald-400" /> :
                                <Minus size={12} className="text-gray-400" />}

                        <span className="text-[10px] text-gray-400">
                            {Math.abs(value - prevValue).toFixed(2)} vs last
                        </span>
                    </>
                ) : (
                    <span className="text-[10px] text-gray-300">Wait for history</span>
                )}
            </div>

            {/* Range Bar */}
            <div className="relative h-1.5 bg-gray-200 rounded-full w-full mt-2">
                {/* Normal Zone Marker (25% to 75%) */}
                <div className="absolute top-0 bottom-0 left-[25%] right-[25%] bg-gray-300/50 rounded-sm" />

                {/* Pointer */}
                <motion.div
                    className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm ${status.bar}`}
                    initial={{ left: '0%' }}
                    animate={{ left: `${currentPos}%` }}
                    style={{ x: '-50%' }}
                />
            </div>
            <div className="flex justify-between text-[8px] text-gray-400 mt-1 font-mono">
                <span>{min}</span>
                <span>{max}</span>
            </div>
        </div>
    )
}
