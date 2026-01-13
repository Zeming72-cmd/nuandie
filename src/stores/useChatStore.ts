import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
    imageUrl?: string
    richContent?: any // ChatRichContent
    dataAction?: any
    reasoning?: string // DeepSeek reasoning content
    timestamp: Date
    hasAnimated?: boolean // To prevent replay on reload
    isThinking?: boolean // To mark a message as a "thought process" block
}

export interface Session {
    id: string
    title: string
    preview: string
    lastUpdated: Date
    messages: Message[]
}

interface ChatState {
    sessions: Session[]
    currentSessionId: string | null
    isThinking: boolean

    // Actions
    createSession: () => string
    switchSession: (id: string) => void
    addMessage: (sessionId: string, message: Omit<Message, 'timestamp'>) => void
    markMessageAsAnimated: (sessionId: string, messageId: string) => void
    setThinking: (thinking: boolean) => void
    updateSessionTitle: (sessionId: string, title: string) => void
    clearHistory: () => void
    deleteSession: (sessionId: string) => void
}

export const useChatStore = create<ChatState>()(
    persist(
        (set) => ({
            sessions: [],
            currentSessionId: null,
            isThinking: false,

            createSession: () => {
                const newSession: Session = {
                    id: Date.now().toString(),
                    title: '新对话',
                    preview: '',
                    lastUpdated: new Date(),
                    messages: []
                }
                set(state => ({
                    sessions: [newSession, ...state.sessions],
                    currentSessionId: newSession.id
                }))
                return newSession.id
            },

            switchSession: (id) => {
                set({ currentSessionId: id })
            },

            addMessage: (sessionId, message) => {
                set(state => {
                    const sessionIndex = state.sessions.findIndex(s => s.id === sessionId)
                    if (sessionIndex === -1) return state

                    const updatedSessions = [...state.sessions]
                    const session = { ...updatedSessions[sessionIndex] }

                    const newMessage = {
                        ...message,
                        timestamp: new Date(),
                        hasAnimated: message.role === 'user' // User messages don't need animation
                    }

                    session.messages = [...session.messages, newMessage]
                    session.lastUpdated = new Date()
                    session.preview = message.content.substring(0, 30)

                    // Auto-generate title if it's the first user message
                    if (session.messages.length === 1 && message.role === 'user') {
                        session.title = message.content.substring(0, 10) + (message.content.length > 10 ? '...' : '')
                    }

                    updatedSessions[sessionIndex] = session

                    // Move to top
                    updatedSessions.splice(sessionIndex, 1)
                    updatedSessions.unshift(session)

                    return { sessions: updatedSessions }
                })
            },

            markMessageAsAnimated: (sessionId, messageId) => {
                set(state => {
                    const sessionIndex = state.sessions.findIndex(s => s.id === sessionId)
                    if (sessionIndex === -1) return state

                    const updatedSessions = [...state.sessions]
                    const session = { ...updatedSessions[sessionIndex] }

                    session.messages = session.messages.map(m =>
                        m.id === messageId ? { ...m, hasAnimated: true } : m
                    )

                    updatedSessions[sessionIndex] = session
                    return { sessions: updatedSessions }
                })
            },

            setThinking: (thinking) => set({ isThinking: thinking }),

            updateSessionTitle: (sessionId, title) => {
                set(state => ({
                    sessions: state.sessions.map(s =>
                        s.id === sessionId ? { ...s, title } : s
                    )
                }))
            },

            clearHistory: () => set({ sessions: [], currentSessionId: null }),

            deleteSession: (sessionId) => {
                set(state => {
                    const newSessions = state.sessions.filter(s => s.id !== sessionId)
                    return {
                        sessions: newSessions,
                        currentSessionId: state.currentSessionId === sessionId
                            ? (newSessions.length > 0 ? newSessions[0].id : null)
                            : state.currentSessionId
                    }
                })
            }
        }),
        {
            name: 'nuandie-chat-storage',
            storage: createJSONStorage(() => localStorage),
            // Handle Date object serialization/deserialization if needed, 
            // but for simple text persistence JSON is usually fine, dates become strings.
            // We might need to revive dates when reading back if we do date math.
            onRehydrateStorage: () => (state) => {
                if (state) {
                    // Revive dates and mark all existing messages as already animated
                    state.sessions.forEach(s => {
                        s.lastUpdated = new Date(s.lastUpdated)
                        s.messages.forEach(m => {
                            m.timestamp = new Date(m.timestamp)
                            m.hasAnimated = true // Prevent replay on reload
                        })
                    })
                }
            }
        }
    )
)
