import { motion } from 'framer-motion'
import { MedSphere } from '../components/features/MedSphere'
import { WeatherCard } from '../components/features/WeatherCard'
import { QuickActions } from '../components/features/QuickActions'

export function Today() {
    const now = new Date()
    const dateStr = now.toLocaleDateString('zh-CN', {
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    })

    const getGreeting = () => {
        const hour = now.getHours()
        if (hour < 6) return '夜深了'
        if (hour < 12) return '早安'
        if (hour < 14) return '午安'
        if (hour < 18) return '下午好'
        return '晚上好'
    }

    return (
        <motion.div
            className="page-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Header */}
            <motion.header
                className="mb-8 pt-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
            >
                <p className="text-caption mb-1 tracking-widest opacity-60">{dateStr}</p>
                <h1 className="text-hero leading-none">
                    {getGreeting()}
                </h1>
                <p className="text-[var(--text-light)] mt-2 font-medium">
                    记得喝杯温水，保持好心情。
                </p>
            </motion.header>

            {/* Weather Card */}
            <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <WeatherCard />
            </motion.div>

            {/* Med Sphere Component */}
            <motion.div
                className="flex justify-center my-8 py-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
            >
                <MedSphere />
            </motion.div>

            {/* Quick Actions Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="text-sm font-semibold text-[var(--text-light)] mb-4 px-1">快捷功能</h3>
                <QuickActions />
            </motion.div>
        </motion.div>
    )
}
