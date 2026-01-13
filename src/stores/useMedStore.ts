import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LocalNotifications } from '@capacitor/local-notifications'

// ==========================================
// Types
// ==========================================

export interface MedicationSchedule {
    id: string
    time: string                    // HH:mm
    daysOfWeek: number[]           // 0=周日，1-6=周一到周六
    description?: string
}

// Keep MealTiming simple
export type MealTimingType = 'before' | 'after' | 'with' | 'any'

export interface MealTiming {
    type: MealTimingType
    note?: string
}

export interface UsageRecord {
    id: string
    medicationId: string
    date: string                    // YYYY-MM-DD
    scheduledTime: string           // HH:mm
    actualTime?: string             // HH:mm
    status: 'pending' | 'taken' | 'missed' | 'skipped'
    notes?: string
}

export interface Medication {
    id: string
    name: string
    dosage: string
    form: '片剂' | '胶囊' | '液体' | '注射'
    schedules: MedicationSchedule[]
    mealTiming: MealTiming
    startDate: string
    endDate?: string
    notes?: string
    enabled: boolean
}

export interface TodayMedicationSchedule {
    medicationId: string
    medicationName: string
    scheduledTime: string
    dosage: string
    mealTiming: string
    mealNote?: string
    status: 'pending' | 'taken' | 'missed' | 'skipped'
    order: number
}

// ==========================================
// Store
// ==========================================

interface MedState {
    // Data
    medications: Medication[]
    usageHistory: UsageRecord[]

    // Legacy (for backward compatibility)
    medName: string
    reminderTime: string
    lastTakenDate: string | null
    lastTakenTime: string | null
    streak: number

    // Computed
    getTodaySchedule: () => TodayMedicationSchedule[]
    getNextMedication: () => TodayMedicationSchedule | null
    getTimeUntilNext: () => { hours: number; minutes: number; seconds: number } | null

    // Actions
    addMedication: (med: Omit<Medication, 'id'>) => void
    updateMedication: (id: string, updates: Partial<Medication>) => void
    deleteMedication: (id: string) => void
    markMedicationTaken: (medicationId: string, scheduledTime: string) => void

    // Legacy Actions
    setMedName: (name: string) => void
    setReminderTime: (time: string) => void
    markTaken: () => void
    undoTaken: () => void
    isTakenToday: () => boolean

    // Notification Actions
    scheduleAllNotifications: () => Promise<void>
    cancelAllNotifications: () => Promise<void>
}

const generateId = () => `med_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// Default medication (优甲乐)
const DEFAULT_MEDICATION: Medication = {
    id: 'med_default_youjiale',
    name: '优甲乐',
    dosage: '50μg',
    form: '片剂',
    schedules: [
        { id: 'sch_1', time: '07:00', daysOfWeek: [0, 1, 2, 3, 4, 5, 6], description: '早上' }
    ],
    mealTiming: {
        type: 'before',
        note: '早餐前30分钟'
    },
    startDate: new Date().toISOString().split('T')[0],
    enabled: true,
    notes: '长期服用，每3个月检查甲功指标'
}

export const useMedStore = create<MedState>()(
    persist(
        (set, get) => ({
            // Initialize with empty medications for new users
            medications: [],
            usageHistory: [],

            // Legacy state
            medName: '优甲乐',
            reminderTime: '07:00',
            lastTakenDate: null,
            lastTakenTime: null,
            streak: 0,

            // Get today's medication schedule
            getTodaySchedule: () => {
                const state = get()
                const medications = state.medications || [DEFAULT_MEDICATION]
                const usageHistory = state.usageHistory || []
                const today = new Date()
                const todayStr = today.toISOString().split('T')[0]
                const dayOfWeek = today.getDay()

                const schedule: TodayMedicationSchedule[] = []

                medications.forEach(med => {
                    if (!med.enabled) return

                    med.schedules.forEach(sch => {
                        if (!sch.daysOfWeek.includes(dayOfWeek)) return

                        // Check if already taken today
                        const usage = usageHistory.find(
                            u => u.medicationId === med.id &&
                                u.date === todayStr &&
                                u.scheduledTime === sch.time
                        )

                        // Map type to display string
                        const timingMap: Record<string, string> = {
                            'before': '餐前',
                            'after': '餐后',
                            'with': '随餐',
                            'any': '不限'
                        }

                        schedule.push({
                            medicationId: med.id,
                            medicationName: med.name,
                            scheduledTime: sch.time,
                            dosage: med.dosage,
                            mealTiming: timingMap[med.mealTiming.type] || '不限',
                            mealNote: med.mealTiming.note,
                            status: usage?.status || 'pending',
                            order: 0
                        })
                    })
                })

                // Sort by time and assign order
                schedule.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
                schedule.forEach((item, idx) => { item.order = idx + 1 })

                return schedule
            },

            // Get the next medication to take
            getNextMedication: () => {
                const schedule = get().getTodaySchedule()
                const now = new Date()
                const currentTime = now.toLocaleTimeString('en-US', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit'
                })

                // Find first pending medication that's not yet passed
                const upcoming = schedule.filter(
                    s => s.status === 'pending' && s.scheduledTime >= currentTime
                )

                return upcoming[0] || null
            },

            // Get time until next medication
            getTimeUntilNext: () => {
                const next = get().getNextMedication()
                if (!next) return null

                const now = new Date()
                const [hours, minutes] = next.scheduledTime.split(':').map(Number)
                const target = new Date()
                target.setHours(hours, minutes, 0, 0)

                const diffMs = target.getTime() - now.getTime()
                if (diffMs < 0) return null

                const totalSeconds = Math.floor(diffMs / 1000)
                const h = Math.floor(totalSeconds / 3600)
                const m = Math.floor((totalSeconds % 3600) / 60)
                const s = totalSeconds % 60

                return { hours: h, minutes: m, seconds: s }
            },

            // Add a new medication
            addMedication: (med) => {
                const newMed: Medication = {
                    ...med,
                    id: generateId()
                }
                set(state => ({
                    medications: [...(state.medications || []), newMed]
                }))
            },

            // Update medication
            updateMedication: (id, updates) => {
                set(state => ({
                    medications: (state.medications || []).map(m =>
                        m.id === id ? { ...m, ...updates } : m
                    )
                }))
                // Re-schedule notifications
                get().scheduleAllNotifications()
            },

            // Delete medication
            deleteMedication: (id) => {
                set(state => ({
                    medications: (state.medications || []).filter(m => m.id !== id)
                }))
                // Re-schedule notifications
                get().scheduleAllNotifications()
            },

            // Mark medication as taken
            markMedicationTaken: (medicationId, scheduledTime) => {
                const now = new Date()
                const todayStr = now.toISOString().split('T')[0]
                const actualTime = now.toLocaleTimeString('en-US', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit'
                })

                const record: UsageRecord = {
                    id: generateId(),
                    medicationId,
                    date: todayStr,
                    scheduledTime,
                    actualTime,
                    status: 'taken'
                }

                set(state => ({
                    usageHistory: [...(state.usageHistory || []), record],
                    // Update legacy state for backward compatibility
                    lastTakenDate: todayStr,
                    lastTakenTime: actualTime,
                    streak: (state.streak || 0) + 1
                }))
            },

            // Legacy actions
            setMedName: (name) => set({ medName: name }),
            setReminderTime: (time) => set({ reminderTime: time }),

            markTaken: () => {
                const { medications, markMedicationTaken, getNextMedication } = get()
                const next = getNextMedication()

                if (next) {
                    markMedicationTaken(next.medicationId, next.scheduledTime)
                } else if (medications.length > 0) {
                    // Fallback: mark the first medication's first schedule as taken
                    const firstMed = medications[0]
                    if (firstMed.schedules.length > 0) {
                        markMedicationTaken(firstMed.id, firstMed.schedules[0].time)
                    }
                }
            },

            undoTaken: () => {
                const today = new Date().toISOString().split('T')[0]
                set(state => ({
                    usageHistory: state.usageHistory.filter(u => u.date !== today),
                    lastTakenDate: null,
                    lastTakenTime: null
                }))
            },

            isTakenToday: () => {
                const { usageHistory } = get()
                if (!usageHistory) return false
                const today = new Date().toISOString().split('T')[0]
                return usageHistory.some(u => u.date === today && u.status === 'taken')
            },

            scheduleAllNotifications: async () => {
                const { medications } = get()
                try {
                    // 1. Cancel pending
                    const pending = await LocalNotifications.getPending()
                    if (pending.notifications.length > 0) {
                        await LocalNotifications.cancel(pending)
                    }

                    // 2. Schedule new
                    const notifications: any[] = []
                    let idCounter = 1000

                    medications.forEach(med => {
                        if (!med.enabled) return
                        med.schedules.forEach(sch => {
                            const [hour, minute] = sch.time.split(':').map(Number)

                            notifications.push({
                                id: idCounter++,
                                title: '服药提醒',
                                body: `该吃药了：${med.name} (${med.dosage})`,
                                schedule: {
                                    on: { hour, minute },
                                    allowWhileIdle: true,
                                    every: 'day'
                                },
                                sound: 'beep.wav',
                                smallIcon: 'ic_stat_med',
                                actionTypeId: '',
                                extra: { medId: med.id }
                            })
                        })
                    })

                    if (notifications.length > 0) {
                        await LocalNotifications.schedule({ notifications })
                        console.log(`Scheduled ${notifications.length} reminders`)
                    }
                } catch (e) {
                    console.warn('Failed to schedule notifications:', e)
                }
            },

            cancelAllNotifications: async () => {
                try {
                    const pending = await LocalNotifications.getPending()
                    if (pending.notifications.length > 0) {
                        await LocalNotifications.cancel(pending)
                    }
                } catch (e) {
                    console.warn('Failed to cancel notifications:', e)
                }
            }
        }),
        {
            name: 'nuandie-med-storage-v3',
        }
    )
)
