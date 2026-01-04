import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Activity, Utensils, Zap } from 'lucide-react'

const actions = [
    { icon: Sparkles, label: '记心情', path: '/advisor' },
    { icon: Activity, label: '记经期', path: '/period' },
    { icon: Utensils, label: '查食物', path: '/food' },
    { icon: Zap, label: '看数据', path: '/settings' },
]

export function QuickActions() {
    const navigate = useNavigate()

    return (
        <div className="grid grid-cols-4 gap-3">
            {actions.map((action, index) => (
                <motion.button
                    key={action.label}
                    className="glass-card py-4 flex flex-col items-center gap-3 pressable bg-white/40 hover:bg-white/60 border-white/50"
                    onClick={() => navigate(action.path)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white to-white/20 shadow-sm flex items-center justify-center text-[var(--primary)]">
                        <action.icon size={20} strokeWidth={2} />
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--text-light)] tracking-wide">
                        {action.label}
                    </span>
                </motion.button>
            ))}
        </div>
    )
}

