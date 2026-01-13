import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useAppStore } from '../stores/useAppStore'
import { useWeatherStore } from '../stores/useWeatherStore'
import { MedSphere } from '../components/features/MedSphere'
import { BigWeatherCard } from '../components/home/BigWeatherCard'
import { BigMonoCard } from '../components/home/BigMonoCard'
import { FunctionGrid } from '../components/home/FunctionGrid'
import { useNavigate } from 'react-router-dom'
import { Calendar } from 'lucide-react'

// 1. Greeting Section
function GreetingSection() {
    const { userName } = useAppStore()
    const getGreeting = () => {
        const h = new Date().getHours()
        if (h < 12) return "上午好"
        if (h < 18) return "下午好"
        return "晚上好"
    }

    return (
        <motion.section
            className="flex flex-col items-start pt-6 pb-2 px-1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h1 className="text-2xl font-bold text-gray-900">
                {getGreeting()}，{userName}
            </h1>
            <p className="text-xs text-gray-500 font-medium mt-1">
                保持好心态，坚持用药就会好
            </p>
        </motion.section>
    )
}

export function Home() {
    const { fetch: fetchWeather } = useWeatherStore()
    const { nextDoctorVisit } = useAppStore()
    const navigate = useNavigate()

    useEffect(() => {
        fetchWeather()
    }, [fetchWeather])

    return (
        <motion.div
            className="pb-32 min-h-screen bg-[#F9FAFB] px-5 pt-[env(safe-area-inset-top)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* 1. Greeting */}
            <GreetingSection />

            {/* 2. MedSphere (Pill Reminder) - Centered */}
            <section className="mt-2 mb-4 flex justify-center">
                <MedSphere />
            </section>

            {/* 2.5 Review Info Card */}
            {nextDoctorVisit && (
                <motion.section
                    className="mb-6 mx-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div
                        className="bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:bg-blue-50/50 transition-colors"
                        onClick={() => navigate('/settings')}
                    >
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                            <Calendar size={22} className="text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-blue-600 font-bold uppercase tracking-wide">下次复查</p>
                            <p className="text-lg font-bold text-gray-900">
                                {new Date(nextDoctorVisit).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        <div className="text-xs text-blue-500 font-medium bg-blue-50 px-3 py-1 rounded-full">
                            {Math.max(0, Math.ceil((new Date(nextDoctorVisit).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))}天后
                        </div>
                    </div>
                </motion.section>
            )}

            {/* 3. Functional Grid */}
            <section className="mt-4 mb-6">
                <div className="flex items-center justify-between mb-3 px-1">
                    <h2 className="text-base font-bold text-gray-900">健康记录</h2>
                </div>
                <FunctionGrid />
            </section>

            {/* 4. Widget Section (Weather + Mono) - Below cards */}
            <section className="mb-24">
                <div className="grid grid-cols-2 gap-4 h-48">
                    {/* Weather Card - Halved size */}
                    <div className="w-full h-full">
                        <BigWeatherCard />
                    </div>
                    {/* Mono Card - Halved size */}
                    <div className="w-full h-full">
                        <BigMonoCard />
                    </div>
                </div>
            </section>
        </motion.div>
    )
}
