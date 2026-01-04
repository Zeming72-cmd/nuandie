import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface MedState {
    medName: string
    reminderTime: string
    lastTakenDate: string | null // ISO Date string
    lastTakenTime: string | null // HH:mm
    streak: number

    setMedName: (name: string) => void
    setReminderTime: (time: string) => void
    markTaken: () => void
    undoTaken: () => void
    isTakenToday: () => boolean
}

export const useMedStore = create<MedState>()(
    persist(
        (set, get) => ({
            medName: '优甲乐',
            reminderTime: '07:00',
            lastTakenDate: null,
            lastTakenTime: null,
            streak: 0,

            setMedName: (name) => set({ medName: name }),
            setReminderTime: (time) => set({ reminderTime: time }),

            markTaken: () => {
                const now = new Date()
                const todayStr = now.toISOString().split('T')[0]
                const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })

                const { lastTakenDate, streak } = get()

                // Check if streak continues (yesterday or today)
                let newStreak = streak
                if (lastTakenDate) {
                    const lastDate = new Date(lastTakenDate)
                    const diffTime = Math.abs(now.getTime() - lastDate.getTime())
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

                    if (diffDays <= 2) { // Allow 1 missed day to break streak logic? Or strict? 
                        // Actually let's keep it simple: if yesterday was taken, streak++
                        // For now just increment if not already taken today
                        if (lastTakenDate !== todayStr) {
                            newStreak += 1
                        }
                    } else {
                        newStreak = 1
                    }
                } else {
                    newStreak = 1
                }

                set({
                    lastTakenDate: todayStr,
                    lastTakenTime: timeStr,
                    streak: newStreak
                })
            },

            undoTaken: () => set({
                lastTakenDate: null, // This is a simple undo, might need better logic if history is needed but consistent with "today"
                lastTakenTime: null
            }),

            isTakenToday: () => {
                const { lastTakenDate } = get()
                if (!lastTakenDate) return false
                const today = new Date().toISOString().split('T')[0]
                return lastTakenDate === today
            }
        }),
        {
            name: 'nuandie-med-storage',
        }
    )
)
