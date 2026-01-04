import { motion } from 'framer-motion'
import { Pill, Check } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { Card } from '../base'

export function TodayFocusCard() {
    const { medName, medTime, medTaken, takeMedicine } = useAppStore()

    const handleComplete = () => {
        takeMedicine()
    }

    return (
        <Card padding="lg" className="relative overflow-hidden">
            {/* 标题 */}
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--text-muted)] mb-1">
                    今日最重要的事
                </h3>
            </div>

            {medTaken ? (
                // 完成态
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-4"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                            <Check className="text-amber-600" size={20} />
                        </div>
                        <div>
                            <p className="text-lg font-medium text-[var(--text-light)]">
                                今天做得很好 💛
                            </p>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">
                                已服用 {medName}
                            </p>
                        </div>
                    </div>
                </motion.div>
            ) : (
                // 未完成态
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary)]/10 to-[var(--primary)]/20 flex items-center justify-center">
                            <Pill className="text-[var(--primary)]" size={20} />
                        </div>
                        <div>
                            <p className="text-base font-medium text-[var(--text)]">
                                {medTime} 服用 {medName}
                            </p>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">
                                记得按时服药哦
                            </p>
                        </div>
                    </div>

                    {/* 主按钮 */}
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleComplete}
                        className="w-full py-3 rounded-[var(--radius-md)] bg-[var(--primary)] text-white font-medium text-sm shadow-sm active:shadow-none transition-shadow"
                    >
                        标记已完成
                    </motion.button>
                </div>
            )}
        </Card>
    )
}
