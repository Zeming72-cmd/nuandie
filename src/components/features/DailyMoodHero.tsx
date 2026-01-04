import { motion } from 'framer-motion'
import { useMoodStore } from '../../stores/useMoodStore'
import { usePeriodStore } from '../../stores/usePeriodStore'
import { Card } from '../base'
import { useMemo } from 'react'

export function DailyMoodHero() {
    // Access stable data directly from stores
    const moodRecords = useMoodStore((state) => state.records)
    const periodRecords = usePeriodStore((state) => state.records)

    // Compute derived data in component (memoized)
    const todayMood = useMemo(() => {
        const today = new Date().toISOString().split('T')[0]
        const todayMoods = moodRecords.filter((r) => r.timestamp.startsWith(today))
        return todayMoods.length > 0 ? todayMoods[0] : null
    }, [moodRecords])

    const hasSymptoms = useMemo(() => {
        if (!periodRecords || periodRecords.length === 0) return false
        // Check latest period for symptoms
        const latest = periodRecords[0]
        return latest?.symptoms && latest.symptoms.length > 0
    }, [periodRecords])

    // 动态生成主文案
    const getMainMessage = () => {
        if (todayMood) {
            return `今天感觉${todayMood.mood} ${todayMood.emoji}`
        }
        if (hasSymptoms) {
            return '身体有点辛苦，我们慢慢来'
        }
        return '新的一天，慢慢照顾自己'
    }

    // 根据时段选择小元素
    const hour = new Date().getHours()
    const emoji = hour < 12 ? '🌱' : hour < 18 ? '🦋' : '☁️'

    return (
        <Card variant="strong" padding="lg" className="relative overflow-hidden">
            {/* 背景渐变 */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 via-transparent to-rose-100/10 pointer-events-none" />

            <div className="relative z-10">
                {/* 小标题 */}
                <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-medium text-[var(--text-muted)] tracking-wide uppercase">
                        暖蝶 · 今日状态
                    </p>
                    {/* 呼吸动画小元素 */}
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.6, 0.9, 0.6],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-2xl"
                    >
                        {emoji}
                    </motion.div>
                </div>

                {/* 主文案 */}
                <h2 className="text-2xl font-bold text-[var(--text)] leading-relaxed">
                    {getMainMessage()}
                </h2>
            </div>
        </Card>
    )
}
