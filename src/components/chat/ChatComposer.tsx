import { useRef, useLayoutEffect } from 'react'
import { Send, ImagePlus, Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { QuickPrompts } from './QuickPrompts'
import { useQuickPrompts } from './useQuickPrompts'

interface ChatComposerProps {
    value: string
    onChange: (value: string) => void
    onSend: () => void
    isLoading?: boolean
    className?: string
}

export function ChatComposer({
    value,
    onChange,
    onSend,
    isLoading,
    className
}: ChatComposerProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null)
    const prompts = useQuickPrompts()

    // Auto-resize textarea (useLayoutEffect for smooth, no-flicker resize)
    useLayoutEffect(() => {
        if (textareaRef.current) {
            // Reset height to auto to get correct scrollHeight
            textareaRef.current.style.height = 'auto'
            // Start small (14px * 1.5 + 16px padding = 37px approx, use 32-36px min)
            // min-height is driven by css, this calc handles expansion
            const newHeight = Math.min(textareaRef.current.scrollHeight, 140)
            textareaRef.current.style.height = `${newHeight}px`
        }
    }, [value])

    const handlePromptSelect = (text: string) => {
        // If current value matches text, send immediately
        if (value === text) {
            onSend()
        } else {
            onChange(text)
            // Optional: Auto focus
            textareaRef.current?.focus()
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            onSend()
        }
    }

    return (
        <div className={cn("w-full flex flex-col gap-1.5", className)}>

            {/* 1. Quick Prompts Row (Weak visual weight) */}
            <div className="mb-0.5">
                <QuickPrompts prompts={prompts} onSelect={handlePromptSelect} />
            </div>

            {/* 2. Chat Composer (Dominant visual weight) */}
            <div className="mx-4 relative group">
                {/* Glow Effect on focus */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-100/40 via-teal-100/40 to-cyan-100/40 rounded-[22px] opacity-0 group-focus-within:opacity-100 blur-md transition duration-500 will-change-opacity" />

                <div className="relative bg-[var(--glass-bg-strong)] backdrop-blur-xl border border-[var(--glass-border)] border-t-[var(--glass-highlight)] rounded-[20px] shadow-sm flex items-end gap-2 p-1.5 transition-all box-border overflow-visible">

                    {/* Left: Upload (Icon Button) */}
                    <button
                        className="w-9 h-9 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-black/5 rounded-full transition-all active:scale-90 flex-shrink-0 mb-0.5"
                        aria-label="上传图片"
                    >
                        <ImagePlus size={20} strokeWidth={1.5} />
                    </button>

                    {/* Middle: Text Input (Transparent/Light Surface) */}
                    <div className="flex-1 min-w-0 bg-transparent rounded-lg transition-colors">
                        <textarea
                            ref={textareaRef}
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="描述你的症状，或粘贴化验值（如 TSH 2.1、FT4 15.2）…"
                            disabled={isLoading}
                            rows={1}
                            // 14px font, 1.5 line height, 8px 10px padding
                            className="w-full bg-transparent border-none outline-none text-[14px] font-normal leading-relaxed text-[var(--text)] placeholder:text-[var(--text-muted)]/60 min-h-[36px] max-h-[140px] py-[8px] px-[10px] resize-none overflow-y-auto align-bottom"
                        />
                    </div>

                    {/* Right: Send Button (Primary Pill) */}
                    <button
                        onClick={onSend}
                        disabled={!value.trim() || isLoading}
                        aria-label="发送消息"
                        className={cn(
                            "h-9 px-4 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 mb-0.5",
                            value.trim() && !isLoading
                                ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] active:translate-y-[1px] shadow-md opacity-100"
                                : "bg-[var(--primary)] text-white shadow-none opacity-40 pointer-events-none"
                        )}
                    >
                        {isLoading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Send size={18} className={cn("transition-transform duration-300", value.trim() ? "translate-x-0.5" : "")} strokeWidth={2} />
                        )}
                    </button>
                </div>
            </div>

            {/* 3. Footer Hint (Privacy) - Caption */}
            <div className="text-center pb-1">
                <p className="text-[10px] text-[var(--text-muted)] opacity-50 font-medium tracking-tight">
                    DeepSeek R1 Enabled • Privacy Protected
                </p>
            </div>
        </div>
    )
}
