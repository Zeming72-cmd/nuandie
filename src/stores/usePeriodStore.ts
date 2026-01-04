import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ===== 经期记录状态 =====
export interface PeriodRecord {
    id: string
    startDate: string
    endDate: string | null
    flow: 'light' | 'medium' | 'heavy'
    symptoms: string[]
    notes: string
}

interface PeriodStats {
    averageCycleLength: number
    averagePeriodLength: number
    lastPeriodDate: string | null
    totalRecords: number
}

interface PeriodState {
    records: PeriodRecord[]
    cycleLength: number  // 平均周期长度
    periodLength: number // 平均经期长度

    // Actions
    startPeriod: (flow: PeriodRecord['flow'], symptoms: string[], date?: string) => void
    endPeriod: (id: string, date?: string) => void
    updatePeriod: (id: string, data: Partial<PeriodRecord>) => void
    deletePeriod: (id: string) => void
    getCurrentPeriod: () => PeriodRecord | null
    getNextPrediction: () => { startDate: Date; endDate: Date } | null
    getStats: () => PeriodStats
    calculateAverages: () => void
}

// 计算两个日期之间的天数
const daysBetween = (date1: string, date2: string): number => {
    const d1 = new Date(date1)
    const d2 = new Date(date2)
    return Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24))
}

export const usePeriodStore = create<PeriodState>()(
    persist(
        (set, get) => ({
            records: [],
            cycleLength: 28,
            periodLength: 5,

            startPeriod: (flow, symptoms, date) => {
                const startDate = date || new Date().toISOString().split('T')[0]

                set((state) => {
                    const newRecords = [
                        {
                            id: `period_${Date.now()}`,
                            startDate,
                            endDate: null,
                            flow,
                            symptoms,
                            notes: '',
                        },
                        ...state.records,
                    ]
                    return { records: newRecords }
                })

                // 自动计算平均值
                setTimeout(() => get().calculateAverages(), 0)
            },

            endPeriod: (id, date) => {
                const endDate = date || new Date().toISOString().split('T')[0]

                set((state) => ({
                    records: state.records.map((r) =>
                        r.id === id ? { ...r, endDate } : r
                    ),
                }))

                // 自动计算平均值
                setTimeout(() => get().calculateAverages(), 0)
            },

            updatePeriod: (id, data) => set((state) => ({
                records: state.records.map((r) =>
                    r.id === id ? { ...r, ...data } : r
                ),
            })),

            deletePeriod: (id) => {
                set((state) => ({
                    records: state.records.filter((r) => r.id !== id),
                }))

                // 自动计算平均值
                setTimeout(() => get().calculateAverages(), 0)
            },

            getCurrentPeriod: () => {
                return get().records.find((r) => r.endDate === null) || null
            },

            getNextPrediction: () => {
                const state = get()
                const completedRecords = state.records
                    .filter((r) => r.endDate !== null)
                    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())

                if (completedRecords.length === 0) return null

                // 使用最后一次经期的开始日期 + 平均周期长度
                const lastPeriod = completedRecords[0]
                const lastStart = new Date(lastPeriod.startDate)

                const nextStart = new Date(lastStart)
                nextStart.setDate(nextStart.getDate() + state.cycleLength)

                const nextEnd = new Date(nextStart)
                nextEnd.setDate(nextEnd.getDate() + state.periodLength - 1)

                return { startDate: nextStart, endDate: nextEnd }
            },

            getStats: () => {
                const state = get()
                const completedRecords = state.records.filter((r) => r.endDate !== null)

                return {
                    averageCycleLength: state.cycleLength,
                    averagePeriodLength: state.periodLength,
                    lastPeriodDate: completedRecords.length > 0
                        ? completedRecords.sort((a, b) =>
                            new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
                          )[0].startDate
                        : null,
                    totalRecords: state.records.length,
                }
            },

            calculateAverages: () => {
                const state = get()
                const completedRecords = state.records
                    .filter((r) => r.endDate !== null)
                    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())

                if (completedRecords.length < 2) return

                // 计算平均周期长度
                const cycleLengths: number[] = []
                for (let i = 0; i < completedRecords.length - 1; i++) {
                    const days = daysBetween(completedRecords[i].startDate, completedRecords[i + 1].startDate)
                    if (days > 0 && days < 60) { // 过滤异常值
                        cycleLengths.push(days)
                    }
                }

                // 计算平均经期长度
                const periodLengths: number[] = []
                completedRecords.forEach(record => {
                    if (record.endDate) {
                        const days = daysBetween(record.startDate, record.endDate) + 1
                        if (days > 0 && days < 15) { // 过滤异常值
                            periodLengths.push(days)
                        }
                    }
                })

                const avgCycle = cycleLengths.length > 0
                    ? Math.round(cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length)
                    : 28

                const avgPeriod = periodLengths.length > 0
                    ? Math.round(periodLengths.reduce((a, b) => a + b, 0) / periodLengths.length)
                    : 5

                set({
                    cycleLength: avgCycle,
                    periodLength: avgPeriod,
                })
            },
        }),
        {
            name: 'nuandie-period-storage',
        }
    )
)

export const PERIOD_SYMPTOMS = [
    '痛经', '腰酸', '头痛', '乳房胀痛',
    '情绪波动', '腹胀', '疲劳', '失眠'
]
