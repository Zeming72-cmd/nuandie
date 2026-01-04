import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { TypewriterText } from '../ui/TypewriterText'
import { cn } from '../../lib/utils'

interface CollapsibleMessageProps {
    content: string
    isNew?: boolean
    onTyping?: () => void
    onComplete?: () => void
}

export function CollapsibleMessage({ content, isNew, onTyping, onComplete }: CollapsibleMessageProps) {
    // Thresholds
    const CHAR_LIMIT = 280

    // Logic: 
    // If it's new (streaming), start expanded.
    // If it's old (history) and long, start collapsed.
    const isLong = content.length > CHAR_LIMIT
    const [expanded, setExpanded] = useState(isNew || !isLong)

    const toggle = () => setExpanded(!expanded)

    // Handling new message streaming
    if (isNew) {
        return (
            <div className="w-full">
                <TypewriterText
                    content={content}
                    isNew={true}
                    onTyping={onTyping}
                    onComplete={onComplete}
                />
            </div>
        )
    }

    if (!isLong) {
        return <div className="whitespace-pre-wrap">{content}</div>
    }

    // Static Long Message Summary
    // Simple summary: First 140 chars + ellipsis
    const summary = content.slice(0, 140) + "..."

    return (
        <div className="w-full">
            {expanded ? (
                <div className="whitespace-pre-wrap animate-in fade-in duration-300">
                    {content}
                </div>
            ) : (
                <div className="whitespace-pre-wrap text-[var(--text)]/80 relative">
                    {summary}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[var(--glass-bg-strong)] to-transparent opacity-80 pointer-events-none" />
                </div>
            )}

            <button
                onClick={toggle}
                className="mt-2 flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors py-1.5 px-3 hover:bg-[var(--primary)]/10 rounded-full"
            >
                {expanded ? (
                    <>
                        <ChevronUp size={14} />
                        <span>收起</span>
                    </>
                ) : (
                    <>
                        <ChevronDown size={14} />
                        <span>展开完整回复 ({content.length}字)</span>
                    </>
                )}
            </button>
        </div>
    )
}
