import { useState, useRef } from 'react'
import { Send, ImagePlus, Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

interface ChatInputProps {
    onSend: (message: string) => void
    isLoading?: boolean
    placeholder?: string
}

export function ChatInput({ onSend, isLoading, placeholder = "告诉暖蝶..." }: ChatInputProps) {
    const [input, setInput] = useState('')
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const handleSend = () => {
        if (!input.trim() || isLoading) return
        onSend(input)
        setInput('')
        if (textareaRef.current) textareaRef.current.style.height = 'auto'
    }

    return (
        <div className="w-full">
            <div className="relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-100 via-orange-100 to-purple-100 rounded-[28px] opacity-75 blur transition duration-500 group-hover:opacity-100" />

                <div className="relative bg-[var(--glass-bg-strong)] backdrop-blur-xl border border-[var(--glass-border)] border-t-[var(--glass-highlight)] rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] flex items-end gap-2 p-2 focus-within:ring-1 focus-within:ring-[var(--primary-light)]/50 transition-all">

                    {/* Left Action Buttons */}
                    <div className="flex pb-0.5">
                        <button
                            className="p-2 text-[var(--text-light)] hover:text-[var(--text)] hover:bg-black/5 rounded-full transition-all active:scale-95"
                            aria-label="上传图片"
                        >
                            <ImagePlus size={20} strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Text Area */}
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault()
                                handleSend()
                            }
                        }}
                        placeholder={placeholder}
                        className="flex-1 bg-transparent border-none outline-none text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)] min-h-[44px] max-h-[120px] py-3 resize-none font-medium leading-relaxed"
                        disabled={isLoading}
                        rows={1}
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement
                            target.style.height = 'auto'
                            target.style.height = `${Math.min(target.scrollHeight, 120)}px`
                        }}
                    />

                    {/* Send Button */}
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        aria-label="发送消息"
                        className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md mb-0.5",
                            input.trim() && !isLoading
                                ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] hover:scale-105 hover:shadow-lg"
                                : "bg-[var(--bg-base)] text-[var(--text-muted)] cursor-not-allowed"
                        )}
                    >
                        {isLoading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Send size={18} className={cn(input.trim() && "ml-0.5")} />
                        )}
                    </button>
                </div>
            </div>

            {/* Tech Specs / Privacy Label */}
            <div className="text-center mt-3 mb-1">
                <p className="text-[10px] text-[var(--text-muted)] opacity-80 scale-90">
                    DeepSeek R1 Enabled • Privacy Protected
                </p>
            </div>
        </div>
    )
}
