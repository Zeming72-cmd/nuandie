import { useWeatherStore } from '../../stores/useWeatherStore'
import { Cloud, Sun, CloudRain, CloudSnow } from 'lucide-react'

export function WeatherCard() {
    const { data } = useWeatherStore()

    if (!data) return null

    const getWeatherIcon = () => {
        // Simplified mapping
        const t = data.temp
        if (t < 5) return CloudSnow
        if (t < 15) return CloudRain
        if (t < 25) return Cloud
        return Sun
    }
    const Icon = getWeatherIcon()

    return (
        <div className="relative overflow-hidden rounded-[var(--radius-card)] p-5 flex items-center justify-between border border-[var(--card-border)] bg-[#E8EEF2]">
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                    <Icon size={20} className="text-[#6B8A99]" strokeWidth={2} />
                    <span className="text-sm font-semibold text-[#6B8A99]">
                        {data.desc}
                    </span>
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-medium text-[#37352F] tracking-tight">
                        {data.temp}°
                    </span>
                </div>
                <p className="text-xs text-[#787774] mt-1 max-w-[200px] leading-relaxed">
                    {data.tip}
                </p>
            </div>
        </div>
    )
}
