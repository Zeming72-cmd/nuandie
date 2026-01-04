import { useState, useEffect } from 'react'

import { Calendar } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { MedSphere } from '../features/MedSphere'

export function TodayCard() {
    const { medTaken, nextDoctorVisit } = useAppStore()
    const [daysUntilDoctor, setDaysUntilDoctor] = useState(0)

    useEffect(() => {
        if (nextDoctorVisit) {
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            const doctorDate = new Date(nextDoctorVisit)
            doctorDate.setHours(0, 0, 0, 0)
            const diffTime = doctorDate.getTime() - today.getTime()
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
            setDaysUntilDoctor(diffDays)
        }
    }, [nextDoctorVisit])

    // Dynamic status message based on time of day
    const getStatusMessage = () => {
        const hour = new Date().getHours()
        if (medTaken) return 'You are glowing today.'
        if (hour < 12) return 'Morning sunlight.'
        if (hour < 18) return 'Golden hour warmth.'
        return 'Starlight rest.'
    }

    return (
        <div className="relative overflow-hidden rounded-[32px] p-8 min-h-[380px] flex flex-col items-center justify-between shadow-[0_20px_60px_-15px_rgba(255,154,158,0.3)] bg-gradient-to-b from-[#FF9A9E] to-[#FECFEF]">

            {/* Top: Status Quote */}
            <div className="text-center pt-2">
                <p className="text-white/80 text-xs tracking-[0.2em] font-bold uppercase mb-2">
                    CURRENT MOOD
                </p>
                <p className="text-2xl font-serif text-white font-medium italic tracking-wide drop-shadow-sm">
                    {getStatusMessage()}
                </p>
            </div>

            {/* Center: MedSphere Anchor */}
            <div className="relative transform scale-125">
                <div className="absolute inset-0 bg-white/20 blur-[50px] rounded-full" />
                <MedSphere />
            </div>

            {/* Bottom: Countdown */}
            <div className="pb-2">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/20 border border-white/20 backdrop-blur-md shadow-sm">
                    <Calendar size={14} className="text-white" />
                    <span className="text-sm font-semibold text-white tracking-wide">
                        {daysUntilDoctor > 0 ? `距离复查还有 ${daysUntilDoctor} 天` : '今天是复查日'}
                    </span>
                </div>
            </div>
        </div>
    )
}
