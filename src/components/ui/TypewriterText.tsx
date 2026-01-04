import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface TypewriterTextProps {
    content: string
    isNew?: boolean
    onComplete?: () => void
    onTyping?: () => void
    className?: string
}

export function TypewriterText({ content, isNew = false, onComplete, onTyping, className }: TypewriterTextProps) {
    const [displayedText, setDisplayedText] = useState(isNew ? '' : content)

    useEffect(() => {
        if (!isNew) {
            setDisplayedText(content)
            return
        }

        let i = 0
        setDisplayedText('')

        const intervalId = setInterval(() => {
            setDisplayedText((prev) => content.substring(0, i + 1))
            i++

            if (onTyping) onTyping()

            if (i >= content.length) {
                clearInterval(intervalId)
                onComplete?.()
            }
        }, 15) // Speed: 15ms per character

        return () => clearInterval(intervalId)
    }, [content, isNew, onComplete])

    return (
        <span className={cn("whitespace-pre-wrap", className)}>
            {displayedText}
            {isNew && displayedText.length < content.length && (
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-1.5 h-4 bg-stone-400 ml-1 align-middle"
                />
            )}
        </span>
    )
}
