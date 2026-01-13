import { motion } from 'framer-motion'

// ==========================================
// 1. Functional Card Icons (Home Grid)
// ==========================================

export function MoodIcon({ animated = true }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-8 h-8 text-red-500"
            viewBox="0 0 48 48"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={animated ? { scale: [1, 1.1, 1] } : {}}
            transition={animated ? { duration: 1.5, repeat: Infinity } : {}}
        >
            {/* Heartbeat Line */}
            <motion.path
                d="M 4 24 L 12 24 L 15 16 L 18 28 L 21 20 L 24 24 L 44 24"
                stroke="currentColor"
                initial={animated ? { pathLength: 0 } : {}}
                animate={animated ? { pathLength: 1 } : {}}
                transition={animated ? { duration: 2, repeat: Infinity } : {}}
            />
            {/* Decorative Heart Form */}
            <path
                d="M 32 10 C 32 8 33.5 6 36 6 C 38.5 6 40 8 40 10 C 40 14 36 18 36 18 C 36 18 32 14 32 10 Z"
                fill="currentColor"
                opacity="0.3"
            />
        </motion.svg>
    );
}

export function PeriodIcon({ animated = true }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-8 h-8 text-purple-500"
            viewBox="0 0 48 48"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Calendar Frame */}
            <rect x="6" y="12" width="36" height="28" rx="3" stroke="currentColor" />
            {/* Grid Lines */}
            <line x1="6" y1="20" x2="42" y2="20" stroke="currentColor" />
            <line x1="18" y1="12" x2="18" y2="40" stroke="currentColor" />
            <line x1="30" y1="12" x2="30" y2="40" stroke="currentColor" />
            {/* Date Dots */}
            <circle cx="12" cy="26" r="2.5" fill="currentColor" />
            <circle cx="24" cy="26" r="2.5" fill="currentColor" />
            <circle cx="36" cy="26" r="2.5" fill="currentColor" />
            {/* Cycle Arrow Animation */}
            <motion.g
                animate={animated ? { rotate: 360 } : {}}
                transition={animated ? { duration: 4, repeat: Infinity, ease: "linear" } : {}}
                origin="center"
                style={{ transformOrigin: "center" }} // Explicit for SVG
            >
                <path
                    d="M 42 6 L 42 12 L 36 12"
                    stroke="currentColor"
                    opacity="0.5"
                />
            </motion.g>
        </motion.svg>
    );
}

export function SymptomIcon({ animated = true }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-8 h-8 text-green-500"
            viewBox="0 0 48 48"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Body Outline Abstract */}
            <circle cx="24" cy="10" r="4" stroke="currentColor" />
            <path
                d="M 24 14 L 24 28 M 18 20 L 30 20 M 24 28 L 18 38 M 24 28 L 30 38"
                stroke="currentColor"
            />
            {/* Scanner Line */}
            <motion.line
                x1="12"
                y1="24"
                x2="36"
                y2="24"
                stroke="currentColor"
                opacity="0.6"
                animate={animated ? { y1: [8, 40], y2: [8, 40] } : {}}
                transition={animated ? { duration: 2, repeat: Infinity } : {}}
            />
        </motion.svg>
    );
}

export function LabIcon({ animated = true }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-8 h-8 text-blue-500"
            viewBox="0 0 48 48"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Doc Frame */}
            <rect x="8" y="6" width="28" height="36" rx="2" stroke="currentColor" />
            {/* Header Line */}
            <line x1="12" y1="14" x2="32" y2="14" stroke="currentColor" strokeWidth="1.5" />
            {/* Bar Chart Bars */}
            <motion.rect
                x="13"
                y="24"
                width="3"
                height="12"
                fill="currentColor"
                animate={animated ? { height: [8, 15, 8] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0 } : {}}
            />
            <motion.rect
                x="19"
                y="24"
                width="3"
                height="12"
                fill="currentColor"
                animate={animated ? { height: [12, 18, 12] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.1 } : {}}
            />
            <motion.rect
                x="25"
                y="24"
                width="3"
                height="12"
                fill="currentColor"
                animate={animated ? { height: [10, 14, 10] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.2 } : {}}
            />
            {/* Dots */}
            <circle cx="12" cy="40" r="1" fill="currentColor" />
            <circle cx="32" cy="40" r="1" fill="currentColor" />
        </motion.svg>
    );
}

// ==========================================
// 2. Navigation Icons (Bottom Dock)
// ==========================================

export function HomeIcon({ animated = false }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            animate={animated ? { y: [-2, 0, -2] } : {}}
            transition={animated ? { duration: 1.5, repeat: Infinity } : {}}
        >
            <path d="M3 13h2v8H3zm4-8h2v16H7zm4-2h2v18h-2zm4 4h2v14h-2zm4-4h2v18h-2z" />
        </motion.svg>
    );
}

export function AdvisorIcon({ animated = false }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            <motion.circle
                cx="9"
                cy="11"
                r="1.5"
                fill="currentColor"
                animate={animated ? { r: [1.5, 2, 1.5] } : {}}
                transition={animated ? { duration: 1, repeat: Infinity } : {}}
            />
            <motion.circle
                cx="15"
                cy="11"
                r="1.5"
                fill="currentColor"
                animate={animated ? { r: [1.5, 2, 1.5] } : {}}
                transition={animated ? { duration: 1, repeat: Infinity, delay: 0.1 } : {}}
            />
            <path
                d="M 9 14 Q 12 16 15 14"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
            />
        </motion.svg>
    );
}

export function FoodIcon({ animated = false }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        >
            <circle cx="12" cy="12" r="10" stroke="currentColor" />
            <motion.circle
                cx="8"
                cy="10"
                r="2.5"
                fill="currentColor"
                animate={animated ? { cy: [10, 12, 10] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity } : {}}
            />
            <motion.circle
                cx="12"
                cy="9"
                r="2.5"
                fill="currentColor"
                animate={animated ? { cy: [9, 11, 9] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.2 } : {}}
            />
            <motion.circle
                cx="16"
                cy="11"
                r="2.5"
                fill="currentColor"
                animate={animated ? { cy: [11, 13, 11] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.4 } : {}}
            />
        </motion.svg>
    );
}

export function SummaryIcon({ animated = false }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        >
            <motion.rect
                x="3"
                y="14"
                width="3"
                height="7"
                fill="currentColor"
                animate={animated ? { height: [5, 8, 5] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0 } : {}}
            />
            <motion.rect
                x="10"
                y="10"
                width="3"
                height="11"
                fill="currentColor"
                animate={animated ? { height: [8, 12, 8] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.15 } : {}}
            />
            <motion.rect
                x="17"
                y="7"
                width="3"
                height="14"
                fill="currentColor"
                animate={animated ? { height: [10, 15, 10] } : {}}
                transition={animated ? { duration: 1.5, repeat: Infinity, delay: 0.3 } : {}}
            />
        </motion.svg>
    );
}

export function SettingsIcon({ animated = false }: { animated?: boolean }) {
    return (
        <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
            animate={animated ? { rotate: 180 } : {}}
            transition={animated ? { duration: 3, repeat: Infinity, ease: "linear" } : {}}
        >
            <circle cx="12" cy="12" r="3" stroke="currentColor" />
            <path
                d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-16.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24"
                stroke="currentColor"
            />
        </motion.svg>
    );
}


// ==========================================
// 3. Special Components (Pill Checkmark)
// ==========================================

export function PillCheckmark() {
    return (
        <motion.div
            className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
                type: "spring",
                stiffness: 120,
                damping: 15,
                delay: 0.5
            }}
        >
            <svg
                className="w-7 h-7 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <motion.path
                    d="M3 12L10 19L21 5"
                    stroke="currentColor"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.8,
                        ease: "easeInOut"
                    }}
                />
            </svg>
        </motion.div>
    );
}
