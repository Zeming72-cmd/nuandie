import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect, useCallback } from 'react'
import { User, ChevronLeft, Plus, History, Trash2, MessageSquare } from 'lucide-react'
import { cn } from '../lib/utils'
import { chat } from '../services/ai'
import { DigitalTwin } from '../components/ui/DigitalTwin'
import { useAppStore } from '../stores/useAppStore'
import { useMedStore } from '../stores/useMedStore'
import { useChatStore } from '../stores/useChatStore'
import { Link } from 'react-router-dom'
import { ThinkingProcess } from '../components/ui/ThinkingProcess'
import { ChatComposer } from '../components/chat/ChatComposer'
import { CollapsibleMessage } from '../components/chat/CollapsibleMessage'

export function Advisor() {
    const { avatarSkin, userName } = useAppStore()
    const { medName, isTakenToday } = useMedStore()
    const {
        sessions,
        currentSessionId,
        createSession,
        switchSession,
        addMessage,
        markMessageAsAnimated,
        deleteSession,
        setThinking,
        isThinking
    } = useChatStore()

    const [isLoading, setIsLoading] = useState(false)
    const [showHistory, setShowHistory] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const [bottomPadding, setBottomPadding] = useState(160) // Default: composer + nav + safe area
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const messageListRef = useRef<HTMLDivElement>(null)
    const composerRef = useRef<HTMLDivElement>(null)

    // Ensure session exists
    useEffect(() => {
        if (!currentSessionId) createSession()
    }, [currentSessionId, createSession])

    const currentSession = sessions.find(s => s.id === currentSessionId)
    const messages = currentSession?.messages || []

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [])

    // ResizeObserver for dynamic composer height
    useEffect(() => {
        if (!composerRef.current) return
        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                // Composer height + BottomNav (~80px) + safe margin (20px)
                const newPadding = entry.contentRect.height + 80 + 20
                setBottomPadding(newPadding)
            }
        })
        observer.observe(composerRef.current)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        scrollToBottom()
    }, [messages, isLoading, isThinking, scrollToBottom])

    const handleSend = async () => {
        const text = inputValue.trim()
        if (!text || !currentSessionId || isLoading) return

        setInputValue('') // Clear input immediately
        addMessage(currentSessionId, {
            id: Date.now().toString(),
            role: 'user',
            content: text
        })

        setIsLoading(true)
        setThinking(true)

        try {
            const context = {
                userName: userName,
                healthStatus: `用户正在使用暖蝶App。药物: ${medName}。今日服药状态: ${isTakenToday() ? '已服用' : '未服用'}。`,
                recentMeds: [medName]
            }

            const response = await chat(text, false, context)

            addMessage(currentSessionId, {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.content,
                reasoning: response.reasoning
            })

        } catch (error) {
            console.error(error)
            addMessage(currentSessionId, {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: '抱歉，我现在无法连接到AI服务。请检查网络配置。'
            })
        } finally {
            setIsLoading(false)
            setThinking(false)
        }
    }

    const handleNewChat = () => {
        createSession()
        setShowHistory(false)
    }

    return (
        <div className="h-[100dvh] flex flex-col bg-[var(--bg-warm)] text-[var(--text)] font-sans overflow-hidden">

            {/* === History Sidebar === */}
            <AnimatePresence>
                {showHistory && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowHistory(false)}
                            className="absolute inset-0 bg-black/20 backdrop-blur-sm z-40"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute inset-y-0 left-0 w-72 bg-[var(--bg-base)]/95 backdrop-blur-xl border-r border-[var(--glass-border)] z-50 flex flex-col shadow-2xl"
                        >
                            <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between">
                                <h2 className="font-bold text-lg text-[var(--text)]">历史对话</h2>
                                <button onClick={handleNewChat} className="p-2 hover:bg-black/5 rounded-full text-[var(--text-light)]">
                                    <Plus size={20} />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                                {sessions.map(session => (
                                    <button
                                        key={session.id}
                                        onClick={() => {
                                            switchSession(session.id)
                                            setShowHistory(false)
                                        }}
                                        className={cn(
                                            "w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group relative",
                                            currentSessionId === session.id
                                                ? "bg-[var(--primary)]/10 border border-[var(--primary)]/20"
                                                : "hover:bg-black/5 border border-transparent"
                                        )}
                                    >
                                        <MessageSquare size={16} className={cn("mt-1", currentSessionId === session.id ? "text-[var(--primary)]" : "text-[var(--text-muted)]")} />
                                        <div className="flex-1 min-w-0">
                                            <h3 className={cn("text-sm font-medium truncate", currentSessionId === session.id ? "text-[var(--primary-dark)]" : "text-[var(--text)]")}>
                                                {session.title || '新对话'}
                                            </h3>
                                            <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                                                {session.lastUpdated ? new Date(session.lastUpdated).toLocaleDateString() : ''}
                                            </p>
                                        </div>
                                        {/* Delete Button */}
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                deleteSession(session.id)
                                            }}
                                            className="absolute right-2 top-3 opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 hover:text-red-500 rounded transition-all"
                                        >
                                            <Trash2 size={14} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* === Header === */}
            <header className="flex-none px-4 py-3 flex items-center justify-between bg-[var(--glass-bg)] backdrop-blur-md border-b border-[var(--glass-border)] z-30 relative shadow-sm">
                <div className="flex items-center gap-2">
                    <Link to="/" className="p-2 -ml-2 hover:bg-black/5 rounded-lg text-[var(--text-light)] transition-colors" aria-label="返回首页">
                        <ChevronLeft size={24} />
                    </Link>
                    <button
                        onClick={() => setShowHistory(true)}
                        className="p-2 hover:bg-black/5 rounded-lg text-[var(--text-light)] transition-colors"
                        aria-label="查看历史"
                    >
                        <History size={24} />
                    </button>
                </div>

                <div className="flex flex-col items-center">
                    <span className="font-bold text-[var(--text)]">暖蝶顾问</span>
                    <div className="flex items-center gap-1.5 h-3">
                        {isLoading || isThinking ? (
                            <>
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                                </span>
                                <span className="text-[10px] text-amber-500 font-medium animate-pulse">
                                    {isThinking ? '思考中...' : '输入中...'}
                                </span>
                            </>
                        ) : (
                            <>
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span className="text-[10px] text-emerald-500 font-medium">在线</span>
                            </>
                        )}
                    </div>
                </div>

                <div className="w-20 flex justify-end"></div>
            </header>

            {/* === Chat Area (Scrollable) === */}
            <div ref={messageListRef} className="flex-1 min-h-0 overflow-y-auto scroll-smooth -webkit-overflow-scrolling-touch w-full relative">
                <div className="max-w-[420px] mx-auto min-h-full px-4 pt-6" style={{ paddingBottom: `${bottomPadding}px` }}>

                    {/* Welcome State */}
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 opacity-60">
                            <div className="w-24 h-24 mb-6 relative">
                                <div className="absolute inset-0 bg-[#e3e1dc] rounded-full animate-pulse" />
                                <DigitalTwin skin={avatarSkin} size={96} />
                            </div>
                            <p className="text-[var(--text-muted)] font-serif italic text-lg text-center">
                                "Is there something you'd like to share?"
                            </p>
                            <p className="text-[var(--text-muted)] text-xs mt-4 text-center px-8">
                                点击下方的快捷提示词，或直接输入您的问题
                            </p>
                        </div>
                    )}

                    {/* Messages */}
                    <div className="space-y-6">
                        {messages.map((msg, idx) => {
                            const shouldAnimate = msg.role === 'assistant' && !msg.hasAnimated
                            const isUser = msg.role === 'user'

                            return (
                                <motion.div
                                    key={msg.id || idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={cn(
                                        "flex gap-3 w-full",
                                        isUser ? "flex-row-reverse" : "flex-row"
                                    )}
                                >
                                    {/* Avatar */}
                                    <div className="flex-shrink-0 mt-1">
                                        {isUser ? (
                                            <div className="w-8 h-8 rounded-full bg-[#e3dad0] flex items-center justify-center text-[var(--text-light)] shadow-sm">
                                                <User size={16} />
                                            </div>
                                        ) : (
                                            <div className="w-9 h-9 rounded-full bg-white border border-[var(--glass-border)] flex items-center justify-center overflow-hidden shadow-sm">
                                                <DigitalTwin skin={avatarSkin} size={36} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Content Bubble */}
                                    <div className={cn(
                                        "flex flex-col max-w-[78%]",
                                        isUser ? "items-end" : "items-start"
                                    )}>
                                        {/* Name Label */}
                                        <span className="text-[9px] font-bold text-[var(--text-muted)] mb-1 px-1 tracking-wider uppercase opacity-70">
                                            {isUser ? 'ME' : 'ADVISOR'}
                                        </span>

                                        {/* Reasoning (Only for AI) */}
                                        {!isUser && msg.reasoning && (
                                            <div className="w-full mb-1.5">
                                                <ThinkingProcess
                                                    reasoning={msg.reasoning}
                                                    isThinking={false}
                                                    onTyping={scrollToBottom}
                                                />
                                            </div>
                                        )}

                                        {/* Message Text */}
                                        <div className={cn(
                                            "px-4 py-3 text-[14px] leading-relaxed break-words shadow-sm transition-all",
                                            isUser
                                                ? "bg-white border border-[#eaddcf] text-[var(--text)] rounded-[20px] rounded-tr-sm shadow-[0_2px_4px_rgba(196,168,130,0.1)]" // User: Solid White + Warm Border
                                                : "bg-[var(--glass-bg-strong)] backdrop-blur-md border border-[var(--glass-border)] text-[var(--text)] rounded-[20px] rounded-tl-sm border-l-2 border-l-[var(--primary-light)]" // AI: Glass + Accent Line
                                        )}>
                                            {isUser ? (
                                                msg.content
                                            ) : (
                                                <CollapsibleMessage
                                                    content={msg.content}
                                                    isNew={shouldAnimate}
                                                    onTyping={scrollToBottom}
                                                    onComplete={() => {
                                                        if (currentSessionId && msg.id) {
                                                            markMessageAsAnimated(currentSessionId, msg.id)
                                                        }
                                                    }}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}

                        {/* Live Thinking Indicator */}
                        {isLoading && (
                            <div className="flex gap-3 w-full">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-9 h-9 rounded-full bg-white border border-[var(--glass-border)] flex items-center justify-center overflow-hidden shadow-sm">
                                        <DigitalTwin skin={avatarSkin} size={36} />
                                    </div>
                                </div>
                                <div className="flex-1 max-w-[85%]">
                                    <span className="text-[10px] text-[var(--text-muted)] mb-1 px-1 block">暖蝶顾问</span>
                                    <ThinkingProcess isThinking={true} />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} className="h-4" />
                    </div>
                </div>
            </div>

            {/* === Input Area (Fixed above BottomNav) === */}
            <div
                ref={composerRef}
                className="fixed left-0 right-0 z-40 w-full flex justify-center pointer-events-none"
                style={{ bottom: 'calc(72px + env(safe-area-inset-bottom, 0px))' }}
            >
                <div className="w-full max-w-[420px] pointer-events-auto">
                    <ChatComposer
                        value={inputValue}
                        onChange={setInputValue}
                        onSend={handleSend}
                        isLoading={isLoading}
                    />
                </div>
            </div>

            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-b from-transparent to-[var(--bg-warm)] opacity-50" />
        </div>
    )
}
