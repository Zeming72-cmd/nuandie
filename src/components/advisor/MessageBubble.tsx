import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatMessage, ChatRichContent } from '../../types/advisor';
import { CheckCircle2, BrainCircuit, ChevronDown, ChevronRight } from 'lucide-react';

interface MessageBubbleProps {
    message: ChatMessage & { hasAnimated?: boolean };
    isLatest: boolean;
    onAnimationComplete?: () => void;
}

export function MessageBubble({ message, isLatest, onAnimationComplete }: MessageBubbleProps) {
    const isUser = message.role === 'user';
    const isAssistant = !isUser;
    // Animate if it's assistant, and hasn't animated yet, or (isLatest and just created)
    // Actually we rely on `hasAnimated` from store. If false, we animate.
    const shouldAnimate = isAssistant && !message.hasAnimated;

    return (
        <div className={`flex flex-col gap-1 mb-6 ${isUser ? 'items-end' : 'items-start'}`}>
            {/* 名字 (仅助手显示, 改为 Mono) */}
            {!isUser && (
                <span className="text-[11px] font-bold text-gray-400 ml-1 mb-1 tracking-wide">
                    Mono
                </span>
            )}

            <div className={`max-w-[88%] sm:max-w-[85%] space-y-2 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>

                {/* Thinking Process (DeepSeek Style) */}
                {message.reasoning && !isUser && (
                    <ThinkingBlock reasoning={message.reasoning} shouldAnimate={shouldAnimate} />
                )}

                {/* Main Content */}
                <div
                    className={`px-4 py-2.5 shadow-sm text-[13px] leading-6 tracking-wide font-sans ${isUser
                        ? 'bg-blue-600 text-white rounded-2xl rounded-br-sm text-left'
                        : 'bg-white text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100/50'
                        }`}
                >
                    {message.imageUrl && (
                        <img
                            src={message.imageUrl}
                            alt="Uploaded"
                            className="w-full max-w-[200px] h-auto rounded-lg mb-2 object-cover"
                        />
                    )}

                    {shouldAnimate ? (
                        <Typewriter
                            text={message.content}
                            speed={15}
                            onComplete={onAnimationComplete}
                        />
                    ) : (
                        <div className="whitespace-pre-wrap">{message.content}</div>
                    )}

                    {/* Timestamp */}
                    <p className={`text-[9px] mt-1 text-right opacity-40 font-medium ${isUser ? 'text-blue-50' : 'text-gray-400'}`}>
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>

                {/* Rich Content & Actions */}
                {message.richContent && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full">
                        <RichContentRenderer content={message.richContent} />
                    </motion.div>
                )}

                {message.dataAction && (
                    <motion.div
                        className="p-2.5 bg-green-50/50 rounded-xl border border-green-100 flex items-center gap-2.5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <CheckCircle2 size={14} className="text-green-600" />
                        <span className="text-xs font-medium text-green-700">
                            {getActionDescription(message.dataAction)}
                        </span>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

// ----------------------------------------------------------------------

function ThinkingBlock({ reasoning, shouldAnimate }: { reasoning: string, shouldAnimate: boolean }) {
    const [isExpanded, setIsExpanded] = useState(shouldAnimate);

    return (
        <div className="bg-gray-50/80 rounded-xl border border-gray-100 overflow-hidden w-full max-w-[280px]">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center gap-2 px-3 py-2 text-[11px] font-medium text-gray-500 hover:bg-gray-100 transition-colors"
            >
                <BrainCircuit size={12} className={isExpanded ? "text-blue-500" : "text-gray-400"} />
                <span>思考过程</span>
                {isExpanded ? <ChevronDown size={12} className="ml-auto" /> : <ChevronRight size={12} className="ml-auto" />}
            </button>
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-gray-100"
                    >
                        <div className="p-3 text-[11px] text-gray-500 leading-relaxed font-mono bg-gray-50/30 whitespace-pre-wrap">
                            {shouldAnimate ? <Typewriter text={reasoning} speed={5} /> : reasoning}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function Typewriter({ text, speed = 20, onComplete }: { text: string, speed?: number, onComplete?: () => void }) {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        let i = 0;
        if (!text) {
            onComplete?.();
            return;
        }

        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayedText(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
                onComplete?.();
            }
        }, speed);
        return () => clearInterval(timer);
    }, [text, speed]);

    return <div className="whitespace-pre-wrap">{displayedText}{displayedText.length < text.length && <span className="animate-pulse inline-block ml-1">▍</span>}</div>;
}

// Rich Content Renderer
function RichContentRenderer({ content }: { content: ChatRichContent }) {
    if (content.type === 'card') {
        return (
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="text-sm font-medium text-gray-900 mb-2">{content.title}</div>
                <div className="text-xs text-gray-500 space-y-1">
                    {typeof content.content === 'object' && content.content !== null ? (
                        Object.entries(content.content).map(([k, v]) => (
                            <div key={k} className="flex justify-between border-b border-gray-50 py-1 last:border-0">
                                <span className="text-gray-400 capitalize">{k}:</span>
                                <span className="font-medium text-gray-700">{String(v)}</span>
                            </div>
                        ))
                    ) : (
                        String(content.content)
                    )}
                </div>
            </div>
        );
    }
    return null;
}

function getActionDescription(action: { type: string, data: any }) {
    const map: Record<string, string> = {
        lab_result: '化验数据已同步',
        mood: '心情已记录',
        medication: '计划已更新',
        symptom: '症状已记录'
    };
    return map[action.type] || '数据已更新';
}
