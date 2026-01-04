import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const QUICK_PROMPTS = [
    "解读我的化验单",
    "TSH/FT3/FT4 怎么看？",
    "我最近很疲劳怎么办",
    "优甲乐怎么吃更稳",
    "饮食禁忌/可以吃什么",
    "经期和甲状腺有关系吗",
    "帮我生成本周计划"
]

interface QuickPromptsProps {
    onSelect: (text: string) => void
    className?: string
}

export function QuickPrompts({ onSelect, className }: QuickPromptsProps) {
    return (
        <div className={cn("w-full overflow-x-auto no-scrollbar py-2", className)}>
            <div className="flex items-center gap-2 px-4 w-max">
                {QUICK_PROMPTS.map((prompt, i) => (
                    <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelect(prompt)}
                        className="
                            h-8 px-4 rounded-full 
                            bg-[var(--glass-bg)] backdrop-blur-md 
                            border border-[var(--glass-border)] 
                            text-[var(--text-xs)] font-medium text-[var(--text)]
                            whitespace-nowrap shadow-sm
                            hover:bg-[var(--glass-bg-hover)] hover:border-[var(--primary-light)]/50
                            transition-all duration-200
                        "
                    >
                        {prompt}
                    </motion.button>
                ))}
            </div>
        </div>
    )
}
