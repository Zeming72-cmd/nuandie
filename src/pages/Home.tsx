import { motion } from 'framer-motion'
import { AppShell } from '../components/base'
import { MedSphere } from '../components/features/MedSphere'
import { StatusDashboard } from '../components/home/StatusDashboard'
import { QuickCareGrid } from '../components/home/QuickCareGrid'
import { WeatherCard } from '../components/home/WeatherCard'

export function Home() {
    return (
        <AppShell className="flex flex-col min-h-screen pt-4 pb-28 relative">

            {/* Layer 1: Top Status */}
            <motion.section
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="px-1 mb-8"
            >
                <StatusDashboard />
            </motion.section>

            {/* Layer 2: Center Core (MedSphere - Legacy Style) */}
            <motion.section
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex-1 flex flex-col items-center justify-center -mt-6 mb-6"
            >
                {/* Visual Wrapper for MedSphere to give it space */}
                <div className="w-64 h-64 flex items-center justify-center">
                    <MedSphere />
                </div>
            </motion.section>

            {/* Layer 3: Functional Grid */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-3 px-1"
            >
                <QuickCareGrid />

                <div className="mt-3">
                    <WeatherCard />
                </div>
            </motion.section>
        </AppShell>
    )
}
