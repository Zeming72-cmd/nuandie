import { WeatherCard } from './WeatherCard'

export function HealthContextCard() {
    return (
        <div>
            <h3 className="text-sm font-semibold text-[var(--text-muted)] mb-3 px-1">
                健康上下文
            </h3>
            <div className="rounded-[var(--radius-xl)] overflow-hidden">
                <WeatherCard />
            </div>
        </div>
    )
}
