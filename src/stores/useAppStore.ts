import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ===== 应用全局状态 =====
interface AppState {
    // 用户信息
    userName: string

    // 药物设置
    medName: string
    medTime: string
    medTaken: boolean
    medTakenTime: string | null

    // API Keys
    geminiKey: string
    claudeKey: string
    deepseekKey: string

    // Avatar
    avatarSkin: string

    // Actions
    setUserName: (name: string) => void
    setMedSettings: (name: string, time: string) => void
    takeMedicine: () => void
    resetMedicine: () => void
    setApiKey: (provider: 'gemini' | 'claude' | 'deepseek', key: string) => void
    setAvatarSkin: (skin: string) => void
    nextDoctorVisit: string // ISO Date string YYYY-MM-DD
    setNextDoctorVisit: (date: string) => void
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            // 初始值
            userName: '暖蝶用户',
            medName: '优甲乐',
            medTime: '07:00',
            medTaken: false,
            medTakenTime: null,
            geminiKey: import.meta.env.VITE_GEMINI_KEY || '',
            claudeKey: import.meta.env.VITE_CLAUDE_KEY || '',
            deepseekKey: import.meta.env.VITE_DEEPSEEK_KEY || '',
            avatarSkin: 'none',
            nextDoctorVisit: '2026-02-15',

            // Actions
            setUserName: (name) => set({ userName: name }),

            setMedSettings: (name, time) => set({ medName: name, medTime: time }),

            takeMedicine: () => set({
                medTaken: true,
                medTakenTime: new Date().toISOString()
            }),

            resetMedicine: () => set({
                medTaken: false,
                medTakenTime: null
            }),

            setApiKey: (provider, key) => set({
                [`${provider}Key`]: key
            } as Partial<AppState>),

            setAvatarSkin: (skin) => set({ avatarSkin: skin }),
            setNextDoctorVisit: (date) => set({ nextDoctorVisit: date }),
        }),
        {
            name: 'app-storage',
            partialize: (state) => ({
                userName: state.userName,
                medName: state.medName,
                medTime: state.medTime,
                medTaken: state.medTaken,
                medTakenTime: state.medTakenTime,
                avatarSkin: state.avatarSkin,
                nextDoctorVisit: state.nextDoctorVisit,
            })
        }
    )
)
