import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HomeIcon, AdvisorIcon, SummaryIcon, SettingsIcon } from '../design/Icons'
import { cn } from '../../lib/utils'

const navItems = [
    { path: '/', label: '首页', icon: HomeIcon, ariaLabel: '前往首页' },
    { path: '/advisor', label: '顾问', icon: AdvisorIcon, ariaLabel: '前往AI顾问' },
    // { path: '/food', label: '食补', icon: FoodIcon, ariaLabel: '前往食物建议' }, // Moved to Insight
    { path: '/summary', label: '洞察', icon: SummaryIcon, ariaLabel: '查看身体洞察' },
    { path: '/settings', label: '设置', icon: SettingsIcon, ariaLabel: '打开设置' },
]

export function BottomNav() {
    return (
        <nav
            className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-gray-100/50 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.05)] pb-[env(safe-area-inset-bottom)]"
            role="navigation"
            aria-label="主导航"
        >
            <div className="max-w-[640px] mx-auto flex justify-around items-center h-[64px] px-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        aria-label={item.ariaLabel}
                        className="relative group flex-1 h-full flex flex-col items-center justify-center cursor-pointer outline-none"
                    >
                        {({ isActive }) => (
                            <motion.div
                                className="flex flex-col items-center justify-center w-full h-full relative"
                                whileTap={{ scale: 0.9 }}
                            >
                                {/* Active Background Glow */}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active-glow"
                                        className="absolute inset-0 bg-gradient-to-b from-blue-50/0 via-blue-50/50 to-blue-50 rounded-lg -z-10"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}

                                {/* Icon */}
                                <motion.div
                                    animate={isActive ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
                                    className={cn(
                                        "transition-colors duration-300",
                                        isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-500"
                                    )}
                                >
                                    <item.icon animated={isActive} />
                                </motion.div>

                                {/* Label */}
                                <motion.span
                                    className={cn(
                                        "text-[10px] font-medium tracking-wide mt-1 transition-colors duration-300",
                                        isActive ? "text-blue-600 font-bold" : "text-gray-400 group-hover:text-gray-500"
                                    )}
                                    animate={isActive ? { y: -2 } : { y: 0 }}
                                >
                                    {item.label}
                                </motion.span>

                                {/* Active Indicator Dot */}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active-dot"
                                        className="absolute bottom-1 w-1 h-1 bg-blue-600 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}
