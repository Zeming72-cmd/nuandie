import { useRef, useEffect } from 'react'
import { Send, ImagePlus, Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

interface ChatComposerProps {
    value: string
    onChange: (value: string) => void
    onSend: () => void
    isLoading?: boolean
    placeholder?: string
    className?: string
}

export function ChatComposer({
    value,
    onChange,
    onSend,
    isLoading,
    placeholder = "描述你的症状或粘贴化验值...",
    className
}: ChatComposerProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
        }
    }, [value])

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            onSend()
        }
    }

    return (
        <div className={cn("w-full space-y-3", className)}>
            <div className="relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-100/50 via-orange-100/50 to-emerald-100/50 rounded-[28px] opacity-0 group-focus-within:opacity-100 blur transition duration-500" />

                <div className="relative bg-[var(--glass-bg-strong)] backdrop-blur-xl border border-[var(--glass-border)] border-t-[var(--glass-highlight)] rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] flex items-end gap-2 p-2 focus-within:ring-1 focus-within:ring-[var(--primary-light)]/30 transition-all">

                    {/* Left Action: Upload */}
                    <button
                        className="p-2.5 text-[var(--text-light)] hover:text-[var(--text)] hover:bg-[var(--glass-bg-hover)] rounded-full transition-all active:scale-95"
                        aria-label="上传图片"
                    >
                        <ImagePlus size={20} className="opacity-80" />
                    </button>

                    {/* Text Area */}
                    <div className="flex-1 bg-[var(--surface-muted)]/30 rounded-xl px-1">
                        <textarea
                            ref={textareaRef}
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={placeholder}
                            disabled={isLoading}
                            rows={1}
                            className="w-full bg-transparent border-none outline-none text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)] min-h-[44px] max-h-[120px] py-2.5 resize-none leading-relaxed"
                        />
                    </div>

                    {/* Right Action: Send */}
                    <button
                        onClick={onSend}
                        disabled={!value.trim() || isLoading}
                        aria-label="发送消息"
                        className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm mb-0.5",
                            value.trim() && !isLoading
                                ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] hover:scale-105 hover:shadow-md"
                                : "bg-[var(--bg-base)] text-[var(--text-muted)] cursor-not-allowed opacity-50"
                        )}
                    >
                        {isLoading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Send size={18} className={cn("transition-transform", value.trim() && "ml-0.5")} />
                        )}
                    </button>
                </div>
            </div>

            {/* Privacy Footer */}
            <div className="text-center">
                <p className="text-[10px] text-[var(--text-muted)] opacity-60 scale-90 font-medium tracking-wide">
                    DeepSeek R1 Enabled • Privacy Protected
                </p>
            </div>
        </div>
    )
}
