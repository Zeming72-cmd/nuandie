import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
    signUp,
    logIn,
    logOut,
    getCurrentUser,
    saveUserData,
    fetchUserData
} from '../services/leancloud'
import { useBodyStore } from './useBodyStore'
import { useChatStore } from './useChatStore'
// Note: We need to access useBodyStore inside actions, but careful with circular deps. 
// Better pattern: call syncing from UI or a separate controller. 
// For now, we'll keep store clean and expose sync method that UI calls.

// Initialize SDK
// Initialize SDK moved to App.tsx to avoid SSR/Module init issues
// initLeanCloud();

// ===== 应用全局状态 =====
interface AppState {
    // User Auth
    // User Auth
    user: any | null // AV.User
    isLoggedIn: boolean
    userAvatar: string // User's profile picture URL

    // 用户信息
    userName: string
    age: string
    gender: string
    height: string
    weight: string
    email: string
    phone: string
    allergies: string

    // 药物设置
    medName: string
    medTime: string
    medTaken: boolean
    medTakenTime: string | null

    // API Keys
    geminiKey: string
    claudeKey: string
    deepseekKey: string
    kimiKey: string

    // Avatar
    avatarSkin: string

    // Actions
    setUserName: (name: string) => void
    setUserAvatar: (url: string) => void
    setPersonalInfo: (info: Partial<AppState>) => void
    setMedSettings: (name: string, time: string) => void
    takeMedicine: () => void
    resetMedicine: () => void
    setApiKey: (provider: 'gemini' | 'claude' | 'deepseek' | 'kimi', key: string) => void
    setAvatarSkin: (skin: string) => void
    nextDoctorVisit: string // ISO Date string YYYY-MM-DD
    setNextDoctorVisit: (date: string) => void

    // Auth Actions
    login: (username: string, pass: string) => Promise<void>
    signup: (username: string, pass: string) => Promise<void>
    logout: () => Promise<void>
    checkUser: () => void
    syncToCloud: () => Promise<void>
    syncFromCloud: () => Promise<void>
    clearAllData: () => Promise<void>
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            // 初始值
            // 初始值
            user: null,
            isLoggedIn: false,
            userName: '暖蝶用户',
            userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
            age: '',
            gender: '女',
            height: '',
            weight: '',
            email: '',
            phone: '',
            allergies: '',
            medName: '优甲乐',
            medTime: '07:00',
            medTaken: false,
            medTakenTime: null,
            geminiKey: import.meta.env.VITE_GEMINI_KEY || '',
            claudeKey: import.meta.env.VITE_CLAUDE_KEY || '',
            deepseekKey: import.meta.env.VITE_DEEPSEEK_KEY || '',
            kimiKey: 'db916bdc-92db-4da5-8df5-ca2f7e962a11',
            avatarSkin: 'none',
            nextDoctorVisit: '',

            // Actions
            setUserName: (name) => set({ userName: name }),
            setUserAvatar: (url) => set({ userAvatar: url }),
            setPersonalInfo: (info) => set((state) => ({ ...state, ...info })),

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

            // Auth Implementation
            checkUser: () => {
                const u = getCurrentUser();
                if (u) {
                    set({ user: u, isLoggedIn: true, userName: u.getUsername() || '用户' });
                }
            },

            login: async (username, pass) => {
                const u = await logIn(username, pass);
                set({ user: u, isLoggedIn: true, userName: username });
            },

            signup: async (username, pass) => {
                const u = await signUp(username, pass);
                set({ user: u, isLoggedIn: true, userName: username });
            },

            logout: async () => {
                await logOut();
                set({ user: null, isLoggedIn: false });
            },

            syncToCloud: async () => {
                const state = get();
                const bodyStore = useBodyStore.getState();
                const chatStore = useChatStore.getState();

                await saveUserData({
                    medName: state.medName,
                    medTime: state.medTime,
                    avatarSkin: state.avatarSkin,
                    age: state.age,
                    gender: state.gender,
                    height: state.height,
                    weight: state.weight,
                    email: state.email,
                    phone: state.phone,
                    allergies: state.allergies,
                    labs: bodyStore.labs,
                    labHistory: bodyStore.labHistory,
                    logs: bodyStore.logs,
                    dimensions: bodyStore.dimensions,
                    chatSessions: chatStore.sessions, // Include chat history
                    nextDoctorVisit: state.nextDoctorVisit,
                    userAvatar: state.userAvatar
                });
            },

            syncFromCloud: async () => {
                const data = await fetchUserData();
                if (data) {
                    set({
                        medName: data.medName || get().medName,
                        medTime: data.medTime || get().medTime,
                        avatarSkin: data.avatarSkin || get().avatarSkin,
                        age: data.age || get().age,
                        gender: data.gender || get().gender,
                        height: data.height || get().height,
                        weight: data.weight || get().weight,
                        email: data.email || get().email,
                        phone: data.phone || get().phone,
                        allergies: data.allergies || get().allergies,
                    });

                    const bodyStore = useBodyStore.getState();
                    if (data.labs) bodyStore.setLabs(data.labs);
                    if (data.labHistory) useBodyStore.setState({ labHistory: data.labHistory });
                    if (data.logs) useBodyStore.setState({ logs: data.logs });

                    // Restore chat sessions
                    if (data.chatSessions && data.chatSessions.length > 0) {
                        useChatStore.setState({ sessions: data.chatSessions });
                    }
                }
            },

            clearAllData: async () => {
                const { clearCloudData } = await import('../services/leancloud');

                // 1. Try to Clear Cloud Data (but don't block on failure)
                try {
                    await clearCloudData();
                } catch (error) {
                    console.warn('Cloud data clear failed (may not exist), continuing with local clear:', error);
                }

                // 2. Clear Local Stores (Content Only) - ALWAYS runs
                const contentStoreKeys = [
                    'body-insight-storage-v2',
                    'nuandie-chat-storage',
                    'nuandie-mood-storage',
                    'nuandie-med-storage-v3',
                    'nuandie-food-storage',
                    'nuandie-period-storage',
                    'OpeningAnimation'
                ];
                contentStoreKeys.forEach(key => localStorage.removeItem(key));

                // 3. Reset Internal State (Content Only) - ALWAYS runs
                set({
                    // Reset Profile Details
                    age: '',
                    gender: '女',
                    height: '',
                    weight: '',
                    email: '',
                    phone: '',
                    allergies: '',

                    // Reset Meds
                    medName: '优甲乐',
                    medTime: '07:00',
                    medTaken: false,
                    medTakenTime: null,

                    // Reset Avatar Skin
                    avatarSkin: 'none',

                    // Reset Next Visit - THIS IS THE KEY FIX
                    nextDoctorVisit: '',
                });

                // 4. Reset other stores
                const { useBodyStore } = await import('./useBodyStore');
                const { useChatStore } = await import('./useChatStore');

                // Reset Body Store
                useBodyStore.setState({
                    labs: null,
                    labHistory: [],
                    logs: {},
                    dimensions: {
                        metabolism: { id: 'metabolism', label: '代谢节律', status: 'unknown', score: 0, trend: 'flat' },
                        energy: { id: 'energy', label: '能量转化', status: 'unknown', score: 0, trend: 'flat' },
                        base_power: { id: 'base_power', label: '基础供能', status: 'unknown', score: 0, trend: 'flat' },
                        immune: { id: 'immune', label: '免疫压力', status: 'unknown', score: 0, trend: 'flat' },
                        oxygen: { id: 'oxygen', label: '氧气运输', status: 'unknown', score: 0, trend: 'flat' },
                        nerves: { id: 'nerves', label: '神经情绪', status: 'unknown', score: 0, trend: 'flat' },
                    } as any
                });

                // Reset Chat Store
                useChatStore.setState({
                    sessions: [],
                    currentSessionId: null
                });

                console.log('All content data cleared, account preserved.');
            }
        }),
        {
            name: 'app-storage',
            partialize: (state) => ({
                userName: state.userName,
                userAvatar: state.userAvatar,
                medName: state.medName,
                medTime: state.medTime,
                medTaken: state.medTaken,
                medTakenTime: state.medTakenTime,
                avatarSkin: state.avatarSkin,
                nextDoctorVisit: state.nextDoctorVisit,
                kimiKey: state.kimiKey,
                isLoggedIn: state.isLoggedIn, // Persist login state flag
                age: state.age,
                gender: state.gender,
                height: state.height,
                weight: state.weight,
                email: state.email,
                phone: state.phone,
                allergies: state.allergies
            })
        }
    )
)
