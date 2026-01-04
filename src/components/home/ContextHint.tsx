import { useWeatherStore } from '../../stores/useWeatherStore'
import { useEffect } from 'react'

export function ContextHint() {
    const { data, fetch } = useWeatherStore()

    useEffect(() => {
        fetch()
    }, [fetch])

    // Generate care advice based on weather
    const getCareAdvice = () => {
        if (!data) return '正在感知今天的环境...'

        if (data.temp < 10) {
            return '天气偏冷，甲减用户体温调节较弱，今天请慢一点'
        }
        if (data.temp > 30) {
            return '天气较热，记得补充水分，不要长时间暴晒'
        }
        if (data.humidity > 80) {
            return '空气潮湿，注意身体保暖，避免着凉'
        }
        return '今天天气适宜，是适合照顾自己的一天'
    }

    if (!data) {
        return (
            <div className="py-4 px-1">
                <div className="h-4 w-20 bg-[var(--physio-cool)]/10 rounded animate-pulse mb-2" />
                <div className="h-3 w-48 bg-[var(--physio-cool)]/10 rounded animate-pulse" />
            </div>
        )
    }

    return (
        <div className="py-6 px-4 text-center">
            {/* Weather line */}
            <p className="text-xs font-medium text-[var(--text-context)] mb-2 tracking-wide opacity-80">
                {data.temp}° · {data.desc}
            </p>

            {/* Care advice - whisper style */}
            <p className="text-[13px] text-[var(--text-context)] leading-relaxed font-normal opacity-90">
                {getCareAdvice()}
            </p>
        </div>
    )
}
