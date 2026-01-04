import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ===== 心情记录状态 =====
export interface MoodRecord {
    id: string
    timestamp: string
    mood: string      // 心情类型
    emoji: string     // 表情
    intensity: number // 强度 1-5
    tags: string[]    // 标签
    note: string      // 备注
}

interface MoodState {
    records: MoodRecord[]

    // Actions
    addMood: (mood: Omit<MoodRecord, 'id' | 'timestamp'>) => void
    deleteMood: (id: string) => void
    getMoodsByDate: (date: string) => MoodRecord[]
    getTodayMoods: () => MoodRecord[]
    getRecentMoods: (days: number) => MoodRecord[]
}

export const useMoodStore = create<MoodState>()(
    persist(
        (set, get) => ({
            records: [],

            addMood: (mood) => set((state) => ({
                records: [
                    {
                        ...mood,
                        id: `mood_${Date.now()}`,
                        timestamp: new Date().toISOString(),
                    },
                    ...state.records,
                ],
            })),

            deleteMood: (id) => set((state) => ({
                records: state.records.filter((r) => r.id !== id),
            })),

            getMoodsByDate: (date) => {
                return get().records.filter((r) =>
                    r.timestamp.startsWith(date)
                )
            },

            getTodayMoods: () => {
                const today = new Date().toISOString().split('T')[0]
                return get().getMoodsByDate(today)
            },

            getRecentMoods: (days) => {
                const cutoff = new Date()
                cutoff.setDate(cutoff.getDate() - days)
                return get().records.filter((r) =>
                    new Date(r.timestamp) >= cutoff
                )
            },
        }),
        {
            name: 'nuandie-mood-storage',
        }
    )
)

// 心情选项
export const MOOD_OPTIONS = [
    { id: 'happy', icon: 'Smile', label: '开心', color: '#FFD93D' },
    { id: 'calm', icon: 'Coffee', label: '平静', color: '#6BCB77' },
    { id: 'tired', icon: 'BatteryLow', label: '疲惫', color: '#9B9B9B' },
    { id: 'anxious', icon: 'CloudRain', label: '焦虑', color: '#FF6B6B' },
    { id: 'sad', icon: 'CloudDrizzle', label: '难过', color: '#4D96FF' },
    { id: 'angry', icon: 'Zap', label: '烦躁', color: '#FF8C32' },
]

export const MOOD_TAGS = [
    '睡眠好', '睡眠差', '运动了', '工作忙',
    '饮食规律', '忘吃药', '天气影响', '压力大'
]
