import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ==========================================
// 1. Fact Layer (Raw Data Input)
// ==========================================

export interface LabData {
    tsh?: number        // mIU/L
    ft3?: number        // pmol/L
    ft4?: number        // pmol/L
    tpoAb?: number      // IU/mL
    tgAb?: number       // IU/mL
    ferritin?: number   // ng/mL
    b12?: number        // pg/mL
    hemoglobin?: number // g/L (Added for Anemia)
    lastUpdated: string // ISO Date
}

export interface LabRecord {
    date: string
    values: Omit<LabData, 'lastUpdated'>
}

export interface DailyLog {
    date: string
    periodDay?: number // 1-28, 0 if not
    mood?: 'stable' | 'happy' | 'anxious' | 'low' | 'irritable'
    symptoms?: string[] // 'fatigue', 'cold', 'brain_fog', etc.
}

// ==========================================
// 2. Dimension Layer (Semantic Output)
// ==========================================

export type DimensionStatus = 'stable' | 'fluctuating' | 'needs_support' | 'unknown'

export interface BodyDimension {
    id: 'metabolism' | 'energy' | 'base_power' | 'immune' | 'oxygen' | 'nerves'
    label: string
    status: DimensionStatus
    score: number // 0-100, 100 is best. Internal use for visual radius/brightness.
    trend: 'up' | 'down' | 'flat'
    insight?: string // Short context derived from facts
}

interface BodyState {
    // Data Storage
    labs: LabData | null
    labHistory: LabRecord[] // New: History
    logs: Record<string, DailyLog> // Key: YYYY-MM-DD

    // Derived State
    dimensions: Record<string, BodyDimension>
    lastDimensionUpdate: string | null

    // Actions
    setLabs: (data: Partial<LabData>) => void
    addLog: (log: Partial<DailyLog>) => void
    getLogToday: () => DailyLog | null
    analyze: () => void // The "Engine" Trigger
}

// Initial Dimensions Config
const INITIAL_DIMENSIONS: Record<string, BodyDimension> = {
    metabolism: { id: 'metabolism', label: '代谢节律', status: 'unknown', score: 0, trend: 'flat' },
    energy: { id: 'energy', label: '能量转化', status: 'unknown', score: 0, trend: 'flat' },
    base_power: { id: 'base_power', label: '基础供能', status: 'unknown', score: 0, trend: 'flat' },
    immune: { id: 'immune', label: '免疫压力', status: 'unknown', score: 0, trend: 'flat' },
    oxygen: { id: 'oxygen', label: '氧气运输', status: 'unknown', score: 0, trend: 'flat' },
    nerves: { id: 'nerves', label: '神经情绪', status: 'unknown', score: 0, trend: 'flat' },
}

export const useBodyStore = create<BodyState>()(
    persist(
        (set, get) => ({
            labs: null,
            labHistory: [
                // Mock History for Demo
                { date: '2025-10-15', values: { tsh: 5.8, ft3: 3.2, ft4: 11.5, ferritin: 22, b12: 280, hemoglobin: 115 } },
                { date: '2025-11-20', values: { tsh: 4.5, ft3: 3.5, ft4: 13.0, ferritin: 28, b12: 310, hemoglobin: 118 } },
                { date: '2025-12-28', values: { tsh: 3.2, ft3: 4.1, ft4: 15.2, ferritin: 45, b12: 450, hemoglobin: 125 } },
            ],
            logs: {},
            dimensions: INITIAL_DIMENSIONS,
            lastDimensionUpdate: null,

            setLabs: (data) => {
                set((state) => ({
                    labs: {
                        ...state.labs,
                        ...data,
                        ...data,
                        lastUpdated: new Date().toISOString()
                    },
                    // Also push to history if it's a new day or update last entry? 
                    // For simplicity, we just append a new record if date differs from last, or update last.
                    // This is simple logic for the demo.
                    labHistory: [
                        ...state.labHistory,
                        {
                            date: new Date().toISOString().split('T')[0],
                            values: { ...state.labs, ...data } as any
                        }
                    ]
                }))
                get().analyze() // Auto-reanalyze on update
            },

            addLog: (inputLog) => {
                const today = new Date().toISOString().split('T')[0]
                set((state) => ({
                    logs: {
                        ...state.logs,
                        [today]: {
                            date: today,
                            ...state.logs[today],
                            ...inputLog
                        }
                    }
                }))
                get().analyze()
            },

            getLogToday: () => {
                const today = new Date().toISOString().split('T')[0]
                return get().logs[today] || null
            },

            // --- THE CORE LOGIC ENGINE ---
            analyze: () => {
                const { labs, getLogToday } = get()
                const todayLog = getLogToday()

                const newDims = { ...INITIAL_DIMENSIONS }

                // Helper to set dimension
                const setDim = (key: string, status: DimensionStatus, reason?: string) => {
                    // Score mapping: stable->90, fluctuating->60, needs_support->40
                    let score = 0
                    if (status === 'stable') score = 90
                    if (status === 'fluctuating') score = 60
                    if (status === 'needs_support') score = 30
                    if (status === 'unknown') score = 10

                    // Trend logic would strictly require history comparison, simplified here
                    newDims[key] = {
                        ...newDims[key],
                        status,
                        score,
                        insight: reason
                    }
                }

                // 1. Metabolism (TSH + Period)
                if (!labs?.tsh) {
                    setDim('metabolism', 'unknown', '缺少 TSH 数据')
                } else {
                    if (labs.tsh > 4.5 || labs.tsh < 0.3) {
                        setDim('metabolism', 'fluctuating', 'TSH 指标波动')
                    } else if (todayLog?.periodDay) {
                        setDim('metabolism', 'fluctuating', '经期荷尔蒙自然波动')
                    } else {
                        setDim('metabolism', 'stable')
                    }
                }

                // 2. Energy Conversion (FT3 + Fatigue)
                if (!labs?.ft3) {
                    setDim('energy', 'unknown', '缺少 FT3 数据')
                } else {
                    const isFatigued = todayLog?.symptoms?.includes('fatigue')
                    if (labs.ft3 < 3.0) { // Hypo FT3
                        setDim('energy', 'needs_support', '转化效率偏低')
                    } else if (isFatigued) {
                        setDim('energy', 'fluctuating', '指标包含疲劳感受')
                    } else {
                        setDim('energy', 'stable')
                    }
                }

                // 3. Base Power (FT4)
                if (!labs?.ft4) {
                    setDim('base_power', 'unknown')
                } else {
                    if (labs.ft4 < 12) setDim('base_power', 'needs_support', '基础储备不足')
                    else setDim('base_power', 'stable')
                }

                // 4. Immune (Antibodies + Period)
                if (!labs?.tpoAb && !labs?.tgAb) {
                    setDim('immune', 'unknown')
                } else {
                    const highAb = (labs.tpoAb || 0) > 34 || (labs.tgAb || 0) > 115
                    if (highAb && todayLog?.periodDay) {
                        setDim('immune', 'fluctuating', '抗体叠加经期压力')
                    } else if (highAb) {
                        setDim('immune', 'needs_support', '长期免疫压力')
                    } else {
                        setDim('immune', 'stable')
                    }
                }

                // 5. Oxygen (Ferritin + Weakness)
                if (!labs?.ferritin) {
                    setDim('oxygen', 'unknown')
                } else {
                    if (labs.ferritin < 30) setDim('oxygen', 'needs_support', '铁储备偏低')
                    else if (labs.ferritin < 50) setDim('oxygen', 'fluctuating', '处于临界区间')
                    else setDim('oxygen', 'stable')
                }

                // 6. Nerves & Mood (B12 + Mood)
                const isMoody = ['low', 'anxious', 'irritable'].includes(todayLog?.mood || '')
                if (!labs?.b12 && !isMoody) {
                    setDim('nerves', 'unknown')
                } else {
                    if ((labs?.b12 || 1000) < 300) {
                        setDim('nerves', 'needs_support', 'B12 缺乏可能影响情绪')
                    } else if (isMoody) {
                        setDim('nerves', 'fluctuating', '记录到情绪波动')
                    } else {
                        setDim('nerves', 'stable')
                    }
                }

                set({
                    dimensions: newDims,
                    lastDimensionUpdate: new Date().toISOString()
                })
            }
        }),
        {
            name: 'body-insight-storage',
        }
    )
)
