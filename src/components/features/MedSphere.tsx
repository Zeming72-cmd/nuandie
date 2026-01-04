import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '../../lib/utils'
import { useMedStore } from '../../stores/useMedStore'

export function MedSphere() {
    const { medName, reminderTime, isTakenToday, markTaken, lastTakenTime } = useMedStore()
    const taken = isTakenToday()

    // Timer logic for "Wait for Breakfast"
    // We want to show a 45 min countdown from when it was taken.
    // Since we only store lastTakenTime (HH:mm) and Date, we can reconstruct the time.
    // Note: This simple logic assumes it was taken today if isTakenToday() is true.

    const [timeLeft, setTimeLeft] = useState<{ m: number, s: number } | null>(null)
    const [canEat, setCanEat] = useState(false)

    useEffect(() => {
        if (taken && lastTakenTime) {
            const [takenHour, takenMinute] = lastTakenTime.split(':').map(Number)
            const takenDate = new Date()
            takenDate.setHours(takenHour, takenMinute, 0, 0)

            // Add 45 minutes
            const eatTime = new Date(takenDate.getTime() + 45 * 60000)

            const updateTimer = () => {
                const current = new Date()
                const diff = eatTime.getTime() - current.getTime()

                if (diff <= 0) {
                    setCanEat(true)
                    setTimeLeft(null)
                    return
                }

                const m = Math.floor(diff / 60000)
                const s = Math.floor((diff % 60000) / 1000)
                setTimeLeft({ m, s })
                setCanEat(false)
            }

            updateTimer()
            const timer = setInterval(updateTimer, 1000)
            return () => clearInterval(timer)
        }

        // Reset state if not taken
        if (!taken) {
            setTimeLeft(null)
            setCanEat(false)
        }
    }, [taken, lastTakenTime])

    return (
        <motion.div
            className={cn(
                "med-sphere group relative",
                taken && "taken"
            )}
            onClick={() => !taken && markTaken()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
                y: [0, -6, 0],
            }}
            transition={{
                y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }
            }}
        >
            <div className="flex flex-col items-center justify-center text-white z-10 w-full h-full p-4 text-center">
                {taken ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-2 backdrop-blur-sm">
                            <Check size={20} strokeWidth={3} className="text-white" />
                        </div>
                        {canEat ? (
                            <>
                                <span className="text-xs font-medium opacity-90 mb-1 tracking-wider">可以进食</span>
                                <span className="text-xl font-bold tracking-tight">Breakfast Time</span>
                            </>
                        ) : (
                            <>
                                <span className="text-xs font-medium opacity-90 mb-1 tracking-wider">等待早餐</span>
                                <span className="text-3xl font-bold tabular-nums tracking-tight">
                                    {timeLeft?.m}:{timeLeft?.s.toString().padStart(2, '0')}
                                </span>
                            </>
                        )}

                    </motion.div>
                ) : (
                    <motion.div className="flex flex-col items-center">
                        <span className="text-xs font-medium opacity-80 mb-1 tracking-wider uppercase">Next Dose</span>
                        <span className="text-4xl font-bold tracking-tight mb-1">{reminderTime}</span>
                        <span className="text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                            {medName}
                        </span>
                    </motion.div>
                )}
            </div>

            {/* Glossy overlay effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/0 to-white/20 pointer-events-none" />
        </motion.div>
    )
}
