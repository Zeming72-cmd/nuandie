import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { fetchWeather } from '../services/weather'
import type { WeatherData } from '../services/weather'

interface WeatherState {
    data: WeatherData | null
    lastFetched: number
    isLoading: boolean
    fetch: (force?: boolean) => Promise<void>
}

// 24 hours cache duration - One time fetch per day essentially
const CACHE_DURATION = 24 * 60 * 60 * 1000

export const useWeatherStore = create<WeatherState>()(
    persist(
        (set, get) => ({
            data: null,
            lastFetched: 0,
            isLoading: false,
            fetch: async (force = false) => {
                const now = Date.now()
                const { lastFetched, data, isLoading } = get()

                // Return if already loading
                if (isLoading) return

                // Return if data is valid and not forced
                if (!force && data && (now - lastFetched < CACHE_DURATION)) {
                    return
                }

                set({ isLoading: true })
                try {
                    const newData = await fetchWeather()
                    set({
                        data: newData,
                        lastFetched: now,
                        isLoading: false
                    })
                } catch (error) {
                    console.error('Weather update failed:', error)
                    set({ isLoading: false })
                }
            }
        }),
        {
            name: 'weather-storage',
            partialize: (state) => ({
                data: state.data,
                lastFetched: state.lastFetched
            })
        }
    )
)
