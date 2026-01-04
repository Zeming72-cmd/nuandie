import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronDown, ChevronRight, Brain } from 'lucide-react'
import { cn } from '../../lib/utils'
import { TypewriterText } from './TypewriterText'

interface ThinkingProcessProps {
    reasoning?: string
    isThinking: boolean
    onTyping?: () => void
}

export function ThinkingProcess({ reasoning, isThinking, onTyping }: ThinkingProcessProps) {
    const [isExpanded, setIsExpanded] = useState(true)

    if (!isThinking && !reasoning) return null

    return (
        <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="my-2 max-w-[85%] ml-12" // Align with avatar offset
        >
            <div
                className={cn(
                    "rounded-2xl border bg-white/50 backdrop-blur-sm overflow-hidden transition-colors",
                    isThinking ? "border-amber-200 bg-amber-50/30" : "border-stone-100"
                )}
            >
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs font-bold text-stone-500 hover:text-stone-700 transition-colors"
                >
                    {isThinking ? (
                        <Brain size={14} className="animate-pulse text-amber-500" />
                    ) : (
                        <Sparkles size={14} className="text-purple-400" />
                    )}

                    <span>
                        {isThinking ? "深度思考中..." : "思考过程"}
                    </span>

                    <div className="flex-1" />

                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <AnimatePresence>
                    {(isExpanded && (reasoning || isThinking)) && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-4 pb-3"
                        >
                            <div className="pt-2 border-t border-stone-100/50 text-xs leading-relaxed text-stone-500 font-mono bg-stone-50/50 p-2 rounded-lg">
                                {reasoning ? (
                                    // Treat as "new" (animating) if it is currently "Thinking" (active generation)
                                    // OR if we passed a specific trigger. 
                                    // Logic: If isThinking is true, we are generating. But in our flow, we generate -> then display full.
                                    // So we need to animate it when it appears in the message list (where isThinking=false).
                                    // We'll trust the parent to mount/unmount or we need a prop.
                                    <TypewriterText content={reasoning} isNew={true} onTyping={onTyping} />
                                ) : (
                                    <div className="flex items-center gap-1">
                                        <span className="w-1 h-1 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1 h-1 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1 h-1 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
