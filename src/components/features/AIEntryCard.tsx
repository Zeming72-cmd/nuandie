import { motion } from 'framer-motion'
import { MessageCircleHeart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../base'

const healingQuotes = [
    '治愈是时间的问题，但有时也是机遇的问题',
    '每一天的小小进步，都值得被温柔以待',
    '身体需要时间，心灵需要陪伴',
    '你不是一个人在面对，暖蝶会陪着你',
    '慢慢来，比较快',
]

export function AIEntryCard() {
    // 随机选择一句治愈文案
    const quote = healingQuotes[Math.floor(Math.random() * healingQuotes.length)]

    return (
        <div className="space-y-4">
            {/* AI 入口卡 */}
            <Link to="/advisor">
                <Card
                    padding="lg"
                    className="group hover:bg-[var(--glass-bg-hover)] active:scale-[0.99] transition-all relative overflow-hidden"
                >
                    {/* 渐变光晕 */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)]/10 blur-3xl rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative z-10 flex items-center justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <Sparkles size={16} className="text-[var(--primary)]" />
                                <h3 className="text-lg font-semibold text-[var(--text)]">
                                    和暖蝶聊聊
                                </h3>
                            </div>
                            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                                不需要准备，我们会慢慢来
                            </p>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/30 flex items-center justify-center flex-shrink-0"
                        >
                            <MessageCircleHeart className="text-[var(--primary)]" size={22} />
                        </motion.div>
                    </div>
                </Card>
            </Link>

            {/* 治愈文案 */}
            <div className="text-center px-6 py-2">
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs font-serif italic text-[var(--text-muted)] leading-loose"
                >
                    "{quote}"
                </motion.p>
            </div>
        </div>
    )
}
