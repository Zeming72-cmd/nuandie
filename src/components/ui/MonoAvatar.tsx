import { motion } from 'framer-motion'

export function MonoAvatar({ size = 48, state = 'idle' }: { size?: number, state?: 'idle' | 'thinking' | 'speaking' }) {
    // Butterfly SVG paths
    const leftWing = "M12 24 C12 24 2 20 2 12 C2 4 10 2 12 8 C14 2 22 4 22 12 C22 20 12 24 12 24Z"

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            {/* Glow Effect */}
            <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] blur-xl opacity-30"
                animate={{
                    scale: state === 'thinking' ? [1, 1.2, 1] : 1,
                    opacity: state === 'thinking' ? [0.3, 0.6, 0.3] : 0.3,
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Orb Body */}
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="wingGradient" x1="2" y1="2" x2="22" y2="24" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#D45D79" />
                        <stop offset="1" stopColor="#E07A5F" />
                    </linearGradient>
                </defs>

                {/* Abstract Butterfly Shape - Morphing */}
                <motion.path
                    d="M12 22C16 22 20 16 20 10C20 5 16 2 12 2C8 2 4 5 4 10C4 16 8 22 12 22Z"
                    fill="url(#wingGradient)"
                    animate={{
                        d: state === 'thinking'
                            ? "M12 23C17 23 21 16 21 10C21 4 17 1 12 1C7 1 3 4 3 10C3 16 7 23 12 23Z" // Expand
                            : "M12 22C16 22 20 16 20 10C20 5 16 2 12 2C8 2 4 5 4 10C4 16 8 22 12 22Z" // Normal
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                    className="drop-shadow-lg"
                />

                {/* Inner sparkle */}
                <motion.circle
                    cx="12" cy="10" r="2"
                    fill="white"
                    fillOpacity="0.8"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                />
            </svg>
        </div>
    )
}
