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
    mcv?: number        // fL (Mean Corpuscular Volume)
    mch?: number        // pg (Mean Corpuscular Hemoglobin)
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

// AI-Generated Comprehensive Insight
export interface AIInsight {
    generatedAt: string
    summary: string[]  // 近期主要发现
    endocrine: { status: string; advice: string }  // 内分泌平衡分析
    nutrition: { sufficient: string[]; needMore: string[]; recommended: string[] }  // 营养状态评估
    lifestyle: string[]  // 生活方式建议
    foodTherapy: { food: string; benefit: string }[]  // 精准食补方案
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

    // AI Insight
    aiInsight: AIInsight | null
    isGeneratingInsight: boolean

    // Actions
    setLabs: (data: Partial<LabData>) => void
    addLabHistory: (record: LabRecord) => void  // New
    addLog: (log: Partial<DailyLog>) => void
    getLogToday: () => DailyLog | null
    analyze: () => void // The "Engine" Trigger
    setAIInsight: (insight: AIInsight) => void
    setGeneratingInsight: (loading: boolean) => void
}

// Medical Reference Ranges (Standard Config)
export const REFERENCE_RANGES = {
    TSH: { min: 0.27, max: 4.2, warnHigh: 3.5 }, // ATA Guidelines, warnHigh for boundary alert
    FT3: { min: 3.1, max: 6.8 },  // Common Lab Range
    FT4: { min: 12, max: 22 },    // Common Lab Range
    TPOAb: { max: 34 },
    TgAb: { max: 115 },
    Ferritin: { min: 30, optimal: 50 }, // Functional Medicine often suggests > 50
    B12: { min: 200, optimal: 450 },
    Hemoglobin: { min: 115, optimal: 130 }, // Female: WHO uses 120, locally 115 is common cutoff
    MCV: { min: 80, max: 100 },
    MCH: { min: 27, max: 31 },
    FT4_FT3_RATIO: { max: 4.5 } // Conversion efficiency threshold
}

// Physiological Limits for Data Validation (Safety)
export const PHYSIOLOGICAL_LIMITS: Record<string, { min: number; max: number }> = {
    tsh: { min: 0, max: 100 },
    ft3: { min: 0, max: 30 },
    ft4: { min: 0, max: 100 },
    tpoAb: { min: 0, max: 10000 },
    tgAb: { min: 0, max: 10000 },
    ferritin: { min: 0, max: 2000 },
    b12: { min: 0, max: 2000 },
    hemoglobin: { min: 0, max: 250 },
    mcv: { min: 50, max: 150 },
    mch: { min: 10, max: 50 }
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
            labHistory: [], // Empty for new users - no mock data
            logs: {},
            dimensions: INITIAL_DIMENSIONS,
            lastDimensionUpdate: null,
            aiInsight: null,
            isGeneratingInsight: false,

            setLabs: (data) => {
                // Data Validation: Check physiological limits
                const validatedData: Partial<LabData> = {}
                for (const [key, value] of Object.entries(data)) {
                    if (key === 'lastUpdated') continue
                    if (typeof value !== 'number') continue

                    const limits = PHYSIOLOGICAL_LIMITS[key]
                    if (limits && (value < limits.min || value > limits.max)) {
                        console.warn(`警告: ${key} 值 ${value} 超出生理范围 (${limits.min}-${limits.max}), 已忽略`)
                        continue // Skip invalid values
                    }
                    (validatedData as any)[key] = value
                }

                if (Object.keys(validatedData).length === 0) return // No valid data

                const today = new Date().toISOString().split('T')[0]
                set((state) => {
                    // Update current labs
                    const newLabs = {
                        ...state.labs,
                        ...validatedData,
                        lastUpdated: new Date().toISOString()
                    }

                    // Update History Logic
                    let newHistory = [...state.labHistory]
                    const lastRecord = newHistory[newHistory.length - 1]

                    if (lastRecord && lastRecord.date === today) {
                        newHistory[newHistory.length - 1] = {
                            ...lastRecord,
                            values: { ...lastRecord.values, ...validatedData }
                        }
                    } else {
                        newHistory.push({
                            date: today,
                            values: newLabs as any
                        })
                    }

                    return {
                        labs: newLabs,
                        labHistory: newHistory
                    }
                })
                get().analyze() // Auto-reanalyze on update
            },

            addLabHistory: (record) => {
                set((state) => ({
                    labHistory: [...(state.labHistory || []), record]
                }))
            },

            addLog: (inputLog) => {
                const today = new Date().toISOString().split('T')[0]
                set((state) => ({
                    logs: {
                        ...state.logs,
                        [today]: {
                            ...state.logs[today],
                            ...inputLog,
                            date: today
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
                    // Score mapping
                    let score = 0
                    if (status === 'stable') score = 90
                    if (status === 'fluctuating') score = 60
                    if (status === 'needs_support') score = 30
                    if (status === 'unknown') score = 10

                    newDims[key] = {
                        ...newDims[key],
                        status,
                        score,
                        insight: reason
                    }
                }

                const ranges = REFERENCE_RANGES;

                // 1. Metabolism (TSH + Period + Boundary Warning)
                if (!labs?.tsh) {
                    setDim('metabolism', 'unknown', '缺少 TSH 数据')
                } else {
                    if (labs.tsh > ranges.TSH.max || labs.tsh < ranges.TSH.min) {
                        setDim('metabolism', 'needs_support', 'TSH 指标异常')
                    } else if (labs.tsh >= ranges.TSH.warnHigh) {
                        // Boundary warning: approaching upper limit
                        setDim('metabolism', 'fluctuating', 'TSH 趋近上限 (≥' + ranges.TSH.warnHigh + ')')
                    } else if (todayLog?.periodDay) {
                        setDim('metabolism', 'fluctuating', '经期荷尔蒙自然波动')
                    } else {
                        setDim('metabolism', 'stable')
                    }
                }

                // 2. Energy Conversion (FT3 + FT4/FT3 Ratio + Fatigue)
                if (!labs?.ft3) {
                    setDim('energy', 'unknown', '缺少 FT3 数据')
                } else {
                    const isFatigued = todayLog?.symptoms?.includes('fatigue')
                    // FT4/FT3 Ratio Check (Conversion Efficiency)
                    const ft4ft3Ratio = labs.ft4 && labs.ft3 ? labs.ft4 / labs.ft3 : null

                    if (labs.ft3 < ranges.FT3.min) {
                        setDim('energy', 'needs_support', '转化效率偏低 (FT3 不足)')
                    } else if (ft4ft3Ratio && ft4ft3Ratio > ranges.FT4_FT3_RATIO.max) {
                        setDim('energy', 'needs_support', 'T4→T3 转化障碍 (比值>' + ranges.FT4_FT3_RATIO.max + ')')
                    } else if (isFatigued) {
                        setDim('energy', 'fluctuating', '记录到疲劳症状')
                    } else {
                        setDim('energy', 'stable')
                    }
                }

                // 3. Base Power (FT4)
                if (!labs?.ft4) {
                    setDim('base_power', 'unknown')
                } else {
                    if (labs.ft4 < ranges.FT4.min) setDim('base_power', 'needs_support', '基础储备不足')
                    else setDim('base_power', 'stable')
                }

                // 4. Immune (Antibodies + Period)
                if (!labs?.tpoAb && !labs?.tgAb) {
                    setDim('immune', 'unknown')
                } else {
                    const highAb = (labs.tpoAb || 0) > ranges.TPOAb.max || (labs.tgAb || 0) > ranges.TgAb.max
                    if (highAb && todayLog?.periodDay) {
                        setDim('immune', 'fluctuating', '抗体叠加经期压力')
                    } else if (highAb) {
                        setDim('immune', 'needs_support', '长期免疫压力')
                    } else {
                        setDim('immune', 'stable')
                    }
                }

                // 5. Oxygen (Anemia Classification: Iron-Deficient / Megaloblastic / Chronic)
                if (!labs?.ferritin && !labs?.hemoglobin) {
                    setDim('oxygen', 'unknown')
                } else {
                    const lowFerritin = (labs.ferritin || 100) < ranges.Ferritin.min
                    const lowHb = (labs.hemoglobin || 150) < ranges.Hemoglobin.min
                    const lowMCV = labs.mcv && labs.mcv < ranges.MCV.min
                    const highMCV = labs.mcv && labs.mcv > ranges.MCV.max
                    const normalMCV = labs.mcv && labs.mcv >= ranges.MCV.min && labs.mcv <= ranges.MCV.max
                    const lowB12 = (labs.b12 || 1000) < ranges.B12.min
                    const abnormalMCH = labs.mch && (labs.mch < ranges.MCH.min || labs.mch > ranges.MCH.max)

                    // Anemia Classification
                    if (lowHb && lowMCV && lowFerritin) {
                        setDim('oxygen', 'needs_support', '缺铁性贫血 (小细胞低色素)')
                    } else if (lowHb && highMCV && lowB12) {
                        setDim('oxygen', 'needs_support', '巨幼细胞贫血 (B12/叶酸缺乏)')
                    } else if (lowHb && normalMCV) {
                        setDim('oxygen', 'needs_support', '慢性病贫血 (正细胞型)')
                    } else if (lowHb) {
                        setDim('oxygen', 'needs_support', '监测到贫血风险 (Hb偏低)')
                    } else if (lowFerritin) {
                        setDim('oxygen', 'needs_support', '铁储备不足')
                    } else if (lowMCV || highMCV || abnormalMCH) {
                        setDim('oxygen', 'fluctuating', '红细胞形态异常 (MCV/MCH)')
                    } else if ((labs.ferritin || 100) < ranges.Ferritin.optimal) {
                        setDim('oxygen', 'fluctuating', '铁储备临界')
                    } else {
                        setDim('oxygen', 'stable')
                    }
                }

                // 6. Nerves & Mood (B12 + Mood)
                const isMoody = ['low', 'anxious', 'irritable'].includes(todayLog?.mood || '')
                if (!labs?.b12 && !isMoody) {
                    setDim('nerves', 'unknown')
                } else {
                    if ((labs?.b12 || 1000) < ranges.B12.min) {
                        setDim('nerves', 'needs_support', 'B12 严重缺乏')
                    } else if ((labs?.b12 || 1000) < ranges.B12.optimal) {
                        setDim('nerves', 'fluctuating', 'B12 储备不足')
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
            },

            setAIInsight: (insight) => set({ aiInsight: insight }),
            setGeneratingInsight: (loading) => set({ isGeneratingInsight: loading }),
        }),
        {
            name: 'body-insight-storage-v2',
        }
    )
)
