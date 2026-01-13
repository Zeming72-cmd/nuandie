import { motion } from 'framer-motion'
import { Calendar, Clock, ChevronRight } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'

export function StatusDashboard() {
    const { nextDoctorVisit } = useAppStore()

    const getGreeting = () => {
        const hour = new Date().getHours()
        if (hour < 12) return "Good Morning"
        if (hour < 18) return "Good Afternoon"
        return "Good Evening"
    }

    const getDaysUntilVisit = () => {
        if (!nextDoctorVisit) return 0
        const today = new Date()
        const doctorDate = new Date(nextDoctorVisit)
        const diffTime = doctorDate.getTime() - today.getTime()
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return days > 0 ? days : 0
    }

    const days = getDaysUntilVisit()

    return (
        <div className="grid grid-cols-2 gap-4 w-full">
            {/* 1. Time Card - Soft Blue */}
            <motion.div
                className="bg-blue-50/80 p-5 rounded-2xl border border-blue-100/50 shadow-sm relative overflow-hidden h-32 flex flex-col justify-between group"
                whileHover={{ y: -2, boxShadow: "0 8px 30px rgba(59, 130, 246, 0.1)" }}
            >
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-200/20 rounded-full -mr-8 -mt-8 blur-xl" />

                <div className="flex justify-between items-start z-10">
                    <div className="bg-white p-2 rounded-xl shadow-sm text-blue-500">
                        <Clock size={16} strokeWidth={2.5} />
                    </div>
                </div>

                <div className="z-10">
                    <h3 className="text-lg font-bold text-gray-800 leading-tight mb-0.5">{getGreeting()}</h3>
                    <p className="text-xs text-gray-500 font-medium tracking-wide">Take care today</p>
                </div>
            </motion.div>

            {/* 2. Visit Card - Soft Purple */}
            <motion.div
                className="bg-purple-50/80 p-5 rounded-2xl border border-purple-100/50 shadow-sm relative overflow-hidden h-32 flex flex-col justify-between group"
                whileHover={{ y: -2, boxShadow: "0 8px 30px rgba(168, 85, 247, 0.1)" }}
            >
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-200/20 rounded-full -mr-8 -mt-8 blur-xl" />

                <div className="flex justify-between items-start z-10">
                    <div className="bg-white p-2 rounded-xl shadow-sm text-purple-500">
                        <Calendar size={16} strokeWidth={2.5} />
                    </div>
                    {days > 0 && <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full">{days} Days</span>}
                </div>

                <div className="z-10">
                    <div className="flex items-center gap-1 mb-0.5">
                        <h3 className="text-lg font-bold text-gray-800 leading-tight">Next Visit</h3>
                        <ChevronRight size={14} className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                    </div>
                    <p className="text-xs text-gray-500 font-medium tracking-wide">
                        {days > 0 ? "Upcoming appointment" : "No appointment set"}
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
