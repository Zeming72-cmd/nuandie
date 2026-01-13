import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../../stores/useAppStore'
import { Check } from 'lucide-react'

export function BreathingCore() {
    const { medTaken, takeMedicine } = useAppStore()

    // Status Text Logic
    const statusText = medTaken ? "已完成" : "等待服药"
    const subText = medTaken ? "身体正在吸收" : "7:00 AM"

    // Animation Variants
    const variants = {
        waiting: {
            scale: [1, 1.05, 1], // More subtle, rational breath
            filter: ["brightness(1)", "brightness(1.02)", "brightness(1)"],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        },
        done: {
            scale: 1,
            transition: { type: "spring" as const, stiffness: 100 }
        }
    }

    return (
        <div
            className="relative w-full py-8 flex flex-col items-center justify-center cursor-pointer"
            onClick={() => !medTaken && takeMedicine()}
        >
            {/* 1. The Sphere (Visual Container) */}
            <motion.div
                className="w-56 h-56 rounded-full flex items-center justify-center relative overflow-hidden"
                style={{
                    backgroundColor: medTaken ? '#E0E0E0' : 'var(--accent-apricot)', // Rational Grey vs Warm Apricot
                    boxShadow: medTaken
                        ? 'inset 0 4px 10px rgba(0,0,0,0.05)'
                        : '0 20px 40px -10px rgba(235, 207, 178, 0.5), inset 0 -4px 10px rgba(0,0,0,0.02)'
                }}
                variants={variants}
                animate={medTaken ? "done" : "waiting"}
                whileTap={!medTaken ? { scale: 0.96 } : {}}
            >
                {/* Internal Info Layer */}
                <div className="flex flex-col items-center z-10 text-center">
                    <AnimatePresence mode="wait">
                        {medTaken ? (
                            <motion.div
                                key="done"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center gap-2"
                            >
                                <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-[#37352F]">
                                    <Check size={20} strokeWidth={3} />
                                </div>
                                <div>
                                    <p className="text-[#37352F] font-bold text-lg tracking-tight">{statusText}</p>
                                    <p className="text-[#37352F]/60 text-xs font-medium">{subText}</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="waiting"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center gap-1"
                            >
                                <p className="text-[#37352F]/50 text-[10px] tracking-[0.2em] uppercase font-bold mb-1">CURRENT</p>
                                <p className="text-[#37352F] text-2xl font-serif italic">{statusText}</p>
                                <p className="text-[#37352F]/60 text-xs mt-1 font-mono tracking-wide">{subText}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Subtle sheen */}
                <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
            </motion.div>

            {/* Visual Anchor Shadow (Separate to keep sphere clean) */}
            {!medTaken && (
                <motion.div
                    className="absolute bottom-4 w-32 h-4 bg-[var(--accent-apricot)] blur-[24px] rounded-full z-[-1]"
                    animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
            )}
        </div>
    )
}
