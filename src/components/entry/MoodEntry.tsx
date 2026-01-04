import { useState, useMemo } from 'react'
import { DataEntryLayout } from './DataEntryLayout'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export function MoodEntry() {
    const navigate = useNavigate()
    const { addLog } = useBodyStore()

    // 0 = Calm/Sunny, 50 = Fluctuating/Cloudy, 100 = Low/Rainy
    const [value, setValue] = useState(25)

    const moodState = useMemo(() => {
        if (value < 35) return {
            text: "平静",
            sub: "Inner Peace",
            mood: 'stable' as const,
            bg: "#FDFBF7", // Warm White
            accent: "#EBCFB2"
        }
        if (value > 65) return {
            text: "低落",
            sub: "Heavy Heart",
            mood: 'low' as const,
            bg: "#E3E5E8", // Muted Grey Blue
            accent: "#94A3B8"
        }
        return {
            text: "波动",
            sub: "Fluctuating",
            mood: 'anxious' as const,
            bg: "#F3E8EA", // Subtle Pinkish
            accent: "#E2B2BC"
        }
    }, [value])

    const handleSave = () => {
        addLog({ mood: moodState.mood })
        navigate('/summary')
    }

    return (
        <DataEntryLayout
            title="今天的情绪感觉如何？"
            subtitle="感受当下的能量流向"
            onSave={handleSave}
            saveLabel="记录心情"
            gradientStart={moodState.bg}
        >
            {/* Visual Aura Feedback */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[100px] transition-colors duration-700 pointer-events-none opacity-60"
                style={{ backgroundColor: moodState.accent }}
            />

            {/* Custom Slider Control */}
            <div className="w-full relative h-[300px] flex items-center justify-center">

                {/* Vertical Track container */}
                <div className="absolute inset-y-0 w-24 bg-white/40 backdrop-blur-md rounded-full border border-white/50 shadow-sm overflow-hidden">
                    {/* Fill Bar */}
                    <motion.div
                        className="absolute bottom-0 inset-x-0 bg-white/60 transition-colors duration-500"
                        style={{ height: `${value}%` }}
                    />
                </div>

                {/* Invisible input covering area */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    // Rotate input to be vertical
                    style={{
                        transform: 'rotate(-90deg)',
                        width: '300px',
                        height: '100px',
                        cursor: 'grab'
                    }}
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="absolute opacity-0 z-20"
                />

                {/* Floating Label Indicator */}
                <motion.div
                    className="absolute pointer-events-none z-10 flex flex-col items-center gap-1"
                    animate={{ y: (50 - value) * 2 }} // Simple parallax movement
                >
                    <span className="text-4xl font-serif text-[var(--text-primary)] tracking-wide">
                        {moodState.text}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] opacity-60">
                        {moodState.sub}
                    </span>
                </motion.div>

            </div>

            {/* Supplement Text */}
            <div className="mt-8 text-center h-10">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={moodState.mood}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-sm text-[var(--text-secondary)]"
                    >
                        {moodState.mood === 'stable' && "今天也是温柔的一天"}
                        {moodState.mood === 'anxious' && "起伏是生命的自然节奏"}
                        {moodState.mood === 'low' && "允许自己什么都不做"}
                    </motion.p>
                </AnimatePresence>
            </div>

        </DataEntryLayout>
    )
}
