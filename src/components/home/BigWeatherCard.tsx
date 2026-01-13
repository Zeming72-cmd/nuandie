import { motion } from 'framer-motion'
import { CloudSun, CloudRain, Snowflake, Wind, MapPin } from 'lucide-react'
import { useWeatherStore } from '../../stores/useWeatherStore'

export function BigWeatherCard() {
    const { data: weather } = useWeatherStore()

    const getWeatherIcon = (main: string) => {
        if (main.includes('Rain')) return CloudRain
        if (main.includes('Snow')) return Snowflake
        if (main.includes('Cloud')) return CloudSun
        return CloudSun
    }

    const Icon = getWeatherIcon(weather?.icon || 'Sun')

    return (
        <div className="relative w-full h-full bg-gradient-to-b from-cyan-400 to-blue-500 rounded-[32px] p-6 text-white overflow-hidden shadow-xl shadow-cyan-500/20 group">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/20 rounded-full blur-[40px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

            {/* Dynamic particles (simple CSS dots) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse" />
                <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-75" />
                <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse delay-150" />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                        <MapPin size={12} className="text-white" />
                        <span className="text-xs font-bold leading-none pt-0.5">{weather?.location || '定位中...'}</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                        <span className="text-4xl font-bold tracking-tighter leading-none mb-1">
                            {weather?.temp || 24}°
                        </span>
                        <span className="text-base font-medium opacity-90 pl-1">
                            {weather?.desc || '晴朗'}
                        </span>
                    </div>

                    <motion.div
                        className="text-white relative"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {/* Glow */}
                        <div className="absolute inset-0 blur-xl bg-white/30 rounded-full" />
                        <Icon size={72} strokeWidth={1.5} className="relative z-10 drop-shadow-lg" />
                    </motion.div>
                </div>

                {/* Footer / Tip */}
                <div className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                    <div className="flex gap-2">
                        <Wind size={16} className="text-blue-100 mt-0.5 shrink-0" />
                        <p className="text-xs font-medium leading-relaxed text-blue-50">
                            {weather?.tip || '今日天气不错，适合出门散步，呼吸新鲜空气。'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
