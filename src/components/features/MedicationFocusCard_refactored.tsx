// src/components/features/MedicationFocusCard_refactored.tsx
import { motion, AnimatePresence } from 'framer-motion'
import { Pill, Check } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { CircularProgress } from './CircularProgress'
import { useState } from 'react'

export function MedicationFocusCard() {
    const { medName, medTime, medTaken, takeMedicine } = useAppStore()
    const [isCompleting, setIsCompleting] = useState(false)

    // 核心升级：引入进度动画
    // 解决问题：原有的“点击即完成”缺少过程感和情绪反馈。
    // 策略：点击按钮后，不直接变为完成态，而是触发一个“完成中”的状态，驱动进度环从0 -> 100的动画。
    const handleComplete = () => {
        setIsCompleting(true)
        // 动画结束后（略长于动画时间），再更新全局状态
        setTimeout(() => {
            takeMedicine()
        }, 1000) // 动画时长 0.8s
    }

    const progress = isCompleting || medTaken ? 100 : 0
    const isCompleted = medTaken

    return (
        <div
            className={`soft-glass-card relative p-5 rounded-[var(--radius-lg)] overflow-hidden ${isCompleted ? 'medication-card--completed' : ''}`}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={isCompleted ? 'completed' : 'pending'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                >
                    {isCompleted ? (
                        // ====================
                        // 完成态
                        // ====================
                        <div className="flex items-center gap-4 py-2">
                            <CircularProgress progress={100} isCompleted={true}>
                                <Check className="text-amber-600" size={24} />
                            </CircularProgress>
                            <div>
                                <p className="text-lg font-medium text-[var(--text)]">
                                    今天做得很好
                                </p>
                                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                                    已于 {medTime} 服用 {medName}
                                </p>
                            </div>
                        </div>
                    ) : (
                        // ====================
                        // 未完成态
                        // ====================
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <CircularProgress progress={progress} isCompleted={false}>
                                    <Pill className="text-[var(--primary)]" size={24} />
                                </CircularProgress>
                                <div>
                                    <p className="text-base font-semibold text-[var(--text)]">
                                        {medTime} 服用 {medName}
                                    </p>
                                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                                        点击按钮，完成今日份的照顾
                                    </p>
                                </div>
                            </div>

                            <motion.button
                                onClick={handleComplete}
                                disabled={isCompleting}
                                className="medication-complete-button"
                                whileTap={{ scale: isCompleting ? 1 : 0.98 }}
                            >
                                {isCompleting ? '记录中...' : '标记已完成'}
                            </motion.button>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
