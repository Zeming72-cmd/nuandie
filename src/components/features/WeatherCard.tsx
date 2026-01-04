import { motion } from 'framer-motion'
import { Sun, Cloud, CloudRain, CloudSnow, Droplets, Thermometer, ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'
import { useWeatherStore } from '../../stores/useWeatherStore'

export function WeatherCard() {
    const { data, fetch } = useWeatherStore()

    useEffect(() => {
        // Initial fetch handled by store logic (checks cache)
        fetch()
    }, [fetch])

    if (!data) return <div className="h-42 animate-pulse bg-white/40 rounded-[32px] w-full" />

    const Icon = data.icon === 'Sun' ? Sun
        : data.icon.includes('Rain') ? CloudRain
            : data.icon.includes('Snow') ? CloudSnow
                : Cloud

    const isWarm = data.temp > 25
    const gradient = isWarm
        ? "from-orange-100/50 to-amber-100/50"
        : "from-blue-100/50 to-cyan-100/50"

    return (
        <motion.div
            className={`glass-card p-6 relative overflow-hidden bg-gradient-to-br ${gradient}`}
            whileHover={{ y: -2 }}
        >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                <Icon size={120} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 rounded-full bg-white/60 text-[10px] font-bold uppercase tracking-wider text-[var(--text-light)]">
                                Weather
                            </span>
                        </div>
                        <h2 className="text-4xl font-bold text-[var(--text)] tracking-tighter">
                            {data.temp}°
                        </h2>
                        <p className="text-sm font-medium text-[var(--text-light)] flex items-center gap-1.5 mt-1">
                            <Icon size={14} />
                            {data.desc}
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-light)]">
                            <Droplets size={12} />
                            {data.humidity}%
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-light)]">
                            <Thermometer size={12} />
                            {data.feelsLike}°
                        </div>
                    </div>

                    <div className="pt-3 border-t border-black/5">
                        <p className="text-xs text-[var(--primary)] font-medium leading-relaxed flex items-start gap-2">
                            <ArrowUpRight size={14} className="flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                            {data.tip}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
