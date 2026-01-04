import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { QuickPrompt } from './types'

interface QuickPromptsProps {
    prompts: QuickPrompt[]
    onSelect: (text: string) => void
    className?: string
}

export function QuickPrompts({ prompts, onSelect, className }: QuickPromptsProps) {
    if (prompts.length === 0) return null

    return (
        <div className={cn("w-full overflow-x-auto no-scrollbar py-2", className)}>
            <div className="flex items-center gap-2 px-4 w-max">
                {prompts.map((prompt, i) => (
                    <motion.button
                        key={prompt.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelect(prompt.text)}
                        className="
                            h-7 px-3 rounded-full 
                            bg-[var(--glass-bg)]/50 backdrop-blur-sm 
                            border border-[var(--glass-border)]/50
                            text-[11px] font-medium text-[var(--text-light)]
                            whitespace-nowrap shadow-none
                            hover:bg-[var(--glass-bg-hover)] hover:text-[var(--text)] hover:border-[var(--primary-light)]/30
                            active:bg-[var(--primary)]/5 active:scale-95
                            transition-all duration-200
                        "
                    >
                        {prompt.label}
                    </motion.button>
                ))}
            </div>
        </div>
    )
}
