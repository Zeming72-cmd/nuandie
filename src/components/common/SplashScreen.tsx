import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'

interface SplashScreenProps {
    onComplete: () => void
    minDuration?: number
}

export function SplashScreen({ onComplete, minDuration = 2000 }: SplashScreenProps) {
    const [phase, setPhase] = useState<'logo' | 'text' | 'exit'>('logo')

    useEffect(() => {
        // Phase 1: Logo appears
        const timer1 = setTimeout(() => setPhase('text'), 600)
        // Phase 2: Exit after minimum duration
        const timer2 = setTimeout(() => setPhase('exit'), minDuration)
        // Phase 3: Notify parent after exit animation
        const timer3 = setTimeout(() => onComplete(), minDuration + 500)

        return () => {
            clearTimeout(timer1)
            clearTimeout(timer2)
            clearTimeout(timer3)
        }
    }, [minDuration, onComplete])

    return (
        <AnimatePresence>
            {phase !== 'exit' && (
                <motion.div
                    className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
                    style={{
                        background: 'linear-gradient(180deg, #EBF4FF 0%, #FFFFFF 50%, #FFF5F5 100%)'
                    }}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                    {/* Background Decorative Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <motion.div
                            className="absolute w-[300px] h-[300px] rounded-full bg-blue-200/30 blur-[80px]"
                            style={{ top: '-10%', left: '-10%' }}
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.5, 0.3]
                            }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.div
                            className="absolute w-[250px] h-[250px] rounded-full bg-pink-200/40 blur-[70px]"
                            style={{ bottom: '10%', right: '-5%' }}
                            animate={{
                                scale: [1.1, 1, 1.1],
                                opacity: [0.4, 0.6, 0.4]
                            }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                        />
                    </div>

                    {/* Logo */}
                    <motion.div
                        className="relative z-10 flex flex-col items-center"
                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            className="w-24 h-24 rounded-[28px] bg-gradient-to-br from-blue-400 via-blue-500 to-pink-400 flex items-center justify-center shadow-2xl shadow-blue-300/50"
                            animate={{
                                boxShadow: [
                                    '0 25px 50px -12px rgba(96, 165, 250, 0.4)',
                                    '0 25px 60px -12px rgba(244, 114, 182, 0.4)',
                                    '0 25px 50px -12px rgba(96, 165, 250, 0.4)'
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <Heart
                                    size={48}
                                    className="text-white fill-white drop-shadow-lg"
                                    strokeWidth={1.5}
                                />
                            </motion.div>
                        </motion.div>

                        {/* App Name */}
                        {phase === 'text' && (
                            <motion.div
                                className="mt-8 text-center"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent">
                                    暖蝶
                                </h1>
                                <p className="text-sm text-gray-400 mt-2 font-medium tracking-widest">
                                    WARMTH
                                </p>
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Loading indicator */}
                    <motion.div
                        className="absolute bottom-[15%] flex gap-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full bg-blue-400/60"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.4, 1, 0.4]
                                }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: i * 0.15
                                }}
                            />
                        ))}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
