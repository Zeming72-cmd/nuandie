import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Haptics, ImpactStyle } from '@capacitor/haptics'
import { useMedStore, type TodayMedicationSchedule } from '../../stores/useMedStore'
import { Check, ChevronUp, Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

function Timer({ targetTime }: { targetTime: Date }) {
    const [timeLeft, setTimeLeft] = useState('')

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date()
            const diff = targetTime.getTime() - now.getTime()

            if (diff <= 0) {
                setTimeLeft('00:00:00')
                return
            }

            const h = Math.floor(diff / (1000 * 60 * 60))
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
            const s = Math.floor((diff % (1000 * 60)) / 1000)

            setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`)
        }, 1000)

        return () => clearInterval(timer)
    }, [targetTime])

    return (
        <span className="tabular-nums text-4xl font-bold tracking-tight">
            {timeLeft}
        </span>
    )
}

export function MedSphere() {
    const navigate = useNavigate()
    const { getTodaySchedule, getNextMedication, markMedicationTaken } = useMedStore()
    const [schedule, setSchedule] = useState<TodayMedicationSchedule[]>([])
    const [nextMed, setNextMed] = useState<TodayMedicationSchedule | null>(null)
    const [showDetails, setShowDetails] = useState(false)
    const [canShowTimer, setCanShowTimer] = useState(false)

    // Sync state
    useEffect(() => {
        const update = () => {
            const s = getTodaySchedule()
            setSchedule(s)
            setNextMed(getNextMedication())
        }
        update()

        // Refresh every minute to update status/timer
        const timer = setInterval(update, 60000)
        return () => clearInterval(timer)
    }, [getTodaySchedule, getNextMedication])

    // Determine target Date object for timer
    const targetDate = nextMed ? (() => {
        const d = new Date()
        const [h, m] = nextMed.scheduledTime.split(':').map(Number)
        d.setHours(h, m, 0, 0)
        return d
    })() : null

    const handleMarkTaken = async () => {
        if (nextMed) {
            await Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => { })
            markMedicationTaken(nextMed.medicationId, nextMed.scheduledTime)
            // Force refresh
            const s = getTodaySchedule()
            setSchedule(s)
            setNextMed(getNextMedication())
        }
    }

    if (!nextMed && schedule.length === 0) {
        return (
            <div className="flex flex-col items-center gap-4 py-8">
                <div className="w-48 h-48 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
                    <p className="text-sm font-medium">今日无服药计划</p>
                </div>
                <button
                    onClick={() => navigate('/settings/medications')}
                    className="flex items-center gap-2 text-sm text-blue-600 font-bold bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition-colors"
                >
                    <Plus size={16} />
                    添加药物
                </button>
            </div>
        )
    }

    // All done state
    if (!nextMed && schedule.length > 0) {
        return (
            <motion.div
                className="w-56 h-56 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-2xl flex flex-col items-center justify-center text-white relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <motion.div
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 text-emerald-500"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                    <Check size={32} strokeWidth={3} />
                </motion.div>
                <p className="font-bold text-lg">今日已完成</p>
                <p className="text-sm opacity-80">太棒了！</p>
            </motion.div>
        )
    }

    return (
        <div className="flex flex-col items-center gap-6 py-6">
            <motion.div
                className="w-56 h-56 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-[0_20px_60px_-15px_rgba(59,130,246,0.6)] flex flex-col items-center justify-center text-white relative overflow-hidden cursor-pointer select-none group"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowDetails(!showDetails)}
            >
                {/* Glow */}
                <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-300/30 to-transparent pointer-events-none"
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Inner Ring */}
                <div className="absolute inset-0 rounded-full border border-white/20 m-1"></div>
                <div className="absolute inset-0 rounded-full border border-white/10 m-3"></div>

                {/* Content */}
                <div className="relative z-10 text-center flex flex-col items-center">
                    <p className="text-xs font-bold tracking-widest opacity-80 mb-1 uppercase">Next Dose</p>

                    {targetDate ? (
                        <Timer targetTime={targetDate} />
                    ) : (
                        <span className="text-4xl font-bold">Ready</span>
                    )}

                    <div className="mt-3">
                        <p className="text-lg font-bold">{nextMed?.medicationName}</p>
                        <p className="text-sm opacity-90">{nextMed?.dosage} · {nextMed?.mealTiming}</p>
                    </div>

                    <div className="mt-4 text-[10px] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                        <span>点击查看详情</span>
                    </div>
                </div>
            </motion.div>

            {/* Quick Action Button */}
            {nextMed && (
                <motion.button
                    onClick={handleMarkTaken}
                    className="flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-full shadow-lg shadow-blue-200 font-bold active:scale-95 transition-all hover:bg-blue-50"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Check size={18} />
                    打卡 {nextMed.medicationName}
                </motion.button>
            )}

            {/* Details Panel */}
            <AnimatePresence>
                {showDetails && (
                    <motion.div
                        className="w-full max-w-sm bg-white rounded-2xl p-4 shadow-xl border border-gray-100 absolute z-50 top-32"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-gray-900">今日日程</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        // Use router navigation
                                        navigate('/settings/medications')
                                    }}
                                    className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded-full hover:bg-blue-100"
                                >
                                    管理
                                </button>
                                <button onClick={() => setShowDetails(false)} className="p-1 hover:bg-gray-100 rounded-full">
                                    <ChevronUp size={20} className="text-gray-400" />
                                </button>
                            </div>
                        </div>
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                            {schedule.map((med, i) => (
                                <div
                                    key={`${med.medicationId}-${med.scheduledTime}`}
                                    className={cn(
                                        "flex items-center justify-between p-3 rounded-xl border",
                                        med.status === 'taken' ? "bg-green-50 border-green-100 opacity-60" :
                                            med === nextMed ? "bg-blue-50 border-blue-200 ring-1 ring-blue-200" :
                                                "bg-gray-50 border-gray-100"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            med.status === 'taken' ? "bg-green-500" :
                                                med === nextMed ? "bg-blue-500" : "bg-gray-300"
                                        )} />
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{med.medicationName}</p>
                                            <p className="text-xs text-gray-500">{med.dosage} · {med.mealTiming}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-mono font-bold text-gray-900 text-sm">{med.scheduledTime}</p>
                                        {med.status === 'taken' && <span className="text-[10px] text-green-600 font-bold">已服</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
