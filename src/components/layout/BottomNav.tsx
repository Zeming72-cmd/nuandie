import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, MessageCircleHeart, UtensilsCrossed, Activity, Settings } from 'lucide-react'
import { cn } from '../../lib/utils'

const navItems = [
    { path: '/', label: '首页', icon: Home, ariaLabel: '前往首页' },
    { path: '/advisor', label: '顾问', icon: MessageCircleHeart, ariaLabel: '前往AI顾问' },
    { path: '/food', label: '食补', icon: UtensilsCrossed, ariaLabel: '前往食物建议' },
    { path: '/summary', label: '洞察', icon: Activity, ariaLabel: '查看身体洞察' },
    { path: '/settings', label: '设置', icon: Settings, ariaLabel: '打开设置' },
]

export function BottomNav() {
    return (
        <nav
            className="fixed bottom-0 left-0 right-0 bottom-nav z-50"
            role="navigation"
            aria-label="主导航"
        >
            <div className="max-w-[420px] mx-auto flex justify-around items-center px-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        aria-label={item.ariaLabel}
                        className={({ isActive }) => cn(
                            "nav-item relative group",
                            "w-11 h-14 min-w-[44px] min-h-[44px]", // 44px 触控区域
                            "flex flex-col items-center justify-center",
                            isActive && "active"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <motion.div
                                    className="flex flex-col items-center gap-0.5"
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <item.icon
                                        size={22}
                                        strokeWidth={isActive ? 2.5 : 2}
                                        className="icon"
                                    />
                                    <span className="text-[10px] font-semibold tracking-wide">{item.label}</span>
                                </motion.div>

                                {/* Active Indicator Dot */}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[var(--primary)]"
                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}
