import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, Plus, Sparkles, Utensils, Activity, Zap,
    Send, Mic, Image as ImageIcon, X, Trash2, Home,
    BrainCircuit, MessageSquare
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../stores/useAppStore';
import { useBodyStore } from '../stores/useBodyStore';
import { useChatStore } from '../stores/useChatStore';
import { usePeriodStore } from '../stores/usePeriodStore'; // Added Import
import { callAIAdvisor } from '../services/aiAdvisor';
import { MessageBubble } from '../components/advisor/MessageBubble';
import { DigitalTwin } from '../components/ui/DigitalTwin';
import { analyzeLabImage } from '../services/ai';

export function Advisor() {
    const navigate = useNavigate();
    const { userName, avatarSkin } = useAppStore();
    const bodyStore = useBodyStore();
    const chatStore = useChatStore();
    const periodStore = usePeriodStore(); // Hook
    const { currentSessionId, sessions } = chatStore;

    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [showSidebar, setShowSidebar] = useState(false);

    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll
    const scrollToBottom = (instant = false) => {
        if (messagesContainerRef.current) {
            const { scrollHeight, clientHeight } = messagesContainerRef.current;
            messagesContainerRef.current.scrollTo({
                top: scrollHeight - clientHeight,
                behavior: instant ? 'auto' : 'smooth'
            });
        }
    };

    // Load active session messages
    const messages = currentSessionId
        ? (sessions.find(s => s.id === currentSessionId)?.messages || [])
        : [];

    useEffect(() => {
        scrollToBottom();
    }, [messages.length, isLoading]);

    // Fix: Mark all historical messages as animated on mount to prevent replay
    useEffect(() => {
        if (currentSessionId && messages.length > 0) {
            messages.forEach(msg => {
                if (!msg.hasAnimated) {
                    chatStore.markMessageAsAnimated(currentSessionId, msg.id);
                }
            });
        }
    }, [currentSessionId]); // Run when session changes

    // Construct Context
    const getAdvisorContext = () => {
        const labs = bodyStore.labs;
        const transformedLabs = labs ? {
            TSH: labs.tsh,
            FT3: labs.ft3,
            FT4: labs.ft4,
            date: labs.lastUpdated?.split('T')[0] || new Date().toISOString().split('T')[0],
        } : undefined;

        // Calculate dynamic health score
        const thyroidScore = labs?.tsh ? Math.max(0, 100 - Math.abs((labs.tsh - 2.5) * 15)) : 75;
        const nutritionScore = labs?.ferritin
            ? (labs.ferritin >= 50 ? 85 : labs.ferritin >= 30 ? 70 : 50)
            : 70;
        const dynamicHealthScore = Math.round((thyroidScore * 0.5) + (nutritionScore * 0.3) + 70 * 0.2);

        return {
            userName: userName || '用户',
            healthScore: dynamicHealthScore,
            latestLabResults: transformedLabs,
            medications: [],
            moodRecords: [],
            labHistory: bodyStore.labHistory || [],
            mainConcerns: ['甲状腺健康'],
        };
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSendMessage = async (text: string = inputValue) => {
        if ((!text.trim() && !selectedImage) || isLoading) return;

        const sessionId = currentSessionId || chatStore.createSession();
        if (currentSessionId !== sessionId) {
            // New session created implicitly if none active
        }

        // 1. Add User Message
        const userMsgId = Date.now().toString();
        chatStore.addMessage(sessionId, {
            id: userMsgId,
            role: 'user',
            content: text,
            imageUrl: selectedImage || undefined,
        });

        setInputValue('');
        const imageToAnalyze = selectedImage;
        setSelectedImage(null);
        setIsLoading(true);

        try {
            let responseContent = '';
            let reasoning = undefined;
            let richContent = undefined;
            let dataAction = undefined;

            if (imageToAnalyze) {
                // Lab Analysis
                const base64 = imageToAnalyze.split(',')[1];
                const result = await analyzeLabImage(base64);
                if (result && result.success && result.values) {
                    if (result.values.tsh) {
                        // Direct Save for Lab
                        bodyStore.setLabs(result.values);
                        responseContent = `收到化验单！\nTSH: ${result.values.tsh}\nFT3: ${result.values.ft3}\nFT4: ${result.values.ft4}\n\n我已经将数据记录下来了。分析如下...`;
                        // Trigger AI to explain
                        const context = getAdvisorContext();
                        const analysis = await callAIAdvisor(`我刚上传了化验单，数据是 TSH ${result.values.tsh}, FT3 ${result.values.ft3}。请帮我分析。`, context);
                        responseContent = analysis.content;
                        reasoning = analysis.reasoning;
                    } else {
                        responseContent = "抱歉，由于图片清晰度或格式原因，我未能成功识别化验单数据。请尝试重新上传更清晰的图片。";
                    }
                } else {
                    responseContent = "收到图片。目前我主要擅长分析化验单，您可以发送化验单给我。";
                }
            } else {
                // Text Only
                const context = getAdvisorContext();
                const response = await callAIAdvisor(text, context);
                responseContent = response.content;
                reasoning = response.reasoning;
                richContent = response.richContent;
                dataAction = response.dataAction;
            }

            // 2. Add Assistant Message
            chatStore.addMessage(sessionId, {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: responseContent,
                reasoning: reasoning,
                richContent: richContent as any,
                dataAction: dataAction,
                hasAnimated: false
            });

            // --- DATA PERSISTENCE HANDLER ---
            if (dataAction) {
                const d = dataAction.data;
                const today = new Date().toISOString().split('T')[0];
                const actionDate = d.date || today;

                if (dataAction.type === 'mood') {
                    bodyStore.addLog({
                        date: actionDate,
                        mood: d.mood,
                        symptoms: d.symptoms
                    });
                }
                if (dataAction.type === 'lab_result') {
                    bodyStore.setLabs({ ...d, lastUpdated: new Date().toISOString() });
                }
                if (dataAction.type === 'period') {
                    // Handle Period
                    periodStore.startPeriod(d.flow || 'medium', d.symptoms || [], actionDate);
                    // Also log symptoms to bodyStore for correlation
                    bodyStore.addLog({
                        date: actionDate,
                        periodDay: 1, // Mark as period day
                        symptoms: d.symptoms
                    });
                }
            }

        } catch (error) {
            console.error('AI Error:', error);
            chatStore.addMessage(sessionId, {
                id: Date.now().toString(),
                role: 'assistant',
                content: '抱歉，我现在有点累，请稍后再试。'
            });
        } finally {
            setIsLoading(false);
        }
    };

    // Capsule Component
    const Capsule = ({ icon: Icon, label, prompt }: { icon: any, label: string, prompt: string }) => (
        <button
            onClick={() => handleSendMessage(prompt)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:bg-blue-50/50 hover:border-blue-100 transition-all whitespace-nowrap active:scale-95"
        >
            <Icon size={12} className="text-blue-500" />
            <span className="text-[11px] font-medium text-gray-600 tracking-wide">{label}</span>
        </button>
    );

    return (
        <div className="flex flex-col h-screen bg-white overflow-hidden relative">

            {/* 1. FIXED HEADER */}
            <header className="fixed top-0 inset-x-0 z-30 h-14 bg-white/80 backdrop-blur-md border-b border-gray-50 flex items-center justify-between px-4 safe-pt">
                <button
                    onClick={() => setShowSidebar(true)}
                    className="p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors"
                >
                    <Menu size={22} />
                </button>
                <div className="font-semibold text-gray-800 flex items-center gap-2 text-sm tracking-wide">
                    {/* Header Branding */}
                    <BrainCircuit size={20} className="text-blue-600" />
                    <span>Mono AI</span>
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse ml-0.5"></span>
                </div>
                <button
                    onClick={() => { chatStore.createSession(); }} // New Chat
                    className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors"
                >
                    <Plus size={22} />
                </button>
            </header>

            {/* 2. SCROLLABLE CONTENT AREA */}
            <div ref={messagesContainerRef} className="flex-1 overflow-y-auto w-full relative pt-14 pb-[160px]">
                {messages.length === 0 ? (
                    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
                        {/* Digital Twin (Mono) */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="mb-8 relative"
                        >
                            <DigitalTwin skin={avatarSkin} size={150} />
                            <div className="absolute inset-0 bg-blue-400/10 blur-[60px] rounded-full -z-10" />
                        </motion.div>
                        <h2 className="text-lg font-medium text-gray-800 text-center tracking-tight">
                            有什么可以帮您的吗？
                        </h2>
                    </div>
                ) : (
                    <div className="px-4 py-6 space-y-6">
                        {messages.map((msg, idx) => (
                            <MessageBubble
                                key={msg.id}
                                message={msg as any}
                                isLatest={idx === messages.length - 1}
                                onAnimationComplete={() => {
                                    if (!msg.hasAnimated && currentSessionId) {
                                        chatStore.markMessageAsAnimated(currentSessionId, msg.id);
                                    }
                                }}
                            />
                        ))}
                        {isLoading && (
                            <div className="flex items-center gap-2 text-gray-300 text-xs px-4">
                                <div className="flex space-x-1">
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                                <span>Mono 思考中...</span>
                            </div>
                        )}
                        <div className="h-4" />
                    </div>
                )}
            </div>

            {/* 3. FIXED INPUT CONTAINER */}
            <div className="fixed left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-gray-100/50 pb-2 pt-2"
                style={{ bottom: 'calc(64px + env(safe-area-inset-bottom))' }}
            >
                {!isLoading && (
                    <div className="flex items-center gap-2 px-4 mb-2 overflow-x-auto no-scrollbar scroll-smooth">
                        <Capsule icon={Sparkles} label="记录心情" prompt="我想记录心情" />
                        <Capsule icon={Activity} label="分析化验单" prompt="帮我分析化验单" />
                        <Capsule icon={Utensils} label="饮食建议" prompt="推荐一些适合我的食物" />
                        <Capsule icon={Zap} label="健康概况" prompt="生成健康简报" />
                    </div>
                )}

                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            className="px-4 mb-2 relative inline-block mx-4"
                        >
                            <div className="relative group">
                                <img src={selectedImage} alt="Preview" className="h-16 rounded-xl shadow-sm border border-gray-200 object-cover" />
                                <button
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute -top-2 -right-2 bg-gray-900/80 text-white rounded-full p-1 shadow-md hover:bg-gray-900"
                                >
                                    <X size={10} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="px-4">
                    {/* INPUT BOX: Reverted to Outer Blue Ring Style + Inner No Outline */}
                    <div className="flex items-end gap-2 bg-gray-50/80 border border-gray-100 p-1.5 pl-3 rounded-[24px] transition-all focus-within:ring-1 focus-within:ring-blue-100 focus-within:bg-white focus-within:border-blue-200 shadow-sm">
                        <button
                            className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <ImageIcon size={20} strokeWidth={1.5} />
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageSelect}
                        />

                        <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="给 Mono 发送消息..."
                            className="flex-1 bg-transparent border-none focus:ring-0 outline-none p-2 min-h-[20px] max-h-32 resize-none text-gray-800 text-[15px] placeholder:text-gray-400 leading-relaxed font-sans"
                            rows={1}
                            style={{ height: 'auto', minHeight: '24px' }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage(inputValue);
                                }
                            }}
                        />

                        {(inputValue.trim() || selectedImage) ? (
                            <button
                                onClick={() => handleSendMessage(inputValue)}
                                className="p-2 bg-blue-600 text-white rounded-full m-0.5 shadow-md shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
                            >
                                <Send size={16} fill="currentColor" />
                            </button>
                        ) : (
                            <button className="p-2 text-gray-300 rounded-full m-0.5" disabled>
                                <Mic size={20} strokeWidth={1.5} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* LEFT SIDEBAR (History & Menu) */}
            <AnimatePresence>
                {showSidebar && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowSidebar(false)}
                        />
                        <motion.div
                            className="fixed inset-y-0 left-0 w-3/4 max-w-xs bg-white text-gray-800 z-50 shadow-2xl safe-pt flex flex-col"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        >
                            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                        <BrainCircuit size={24} className="text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">Mono AI</h3>
                                        <p className="text-xs text-gray-500">Free Research Preview</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                                <div className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">History</div>
                                {sessions.map((session) => (
                                    <button
                                        key={session.id}
                                        onClick={() => {
                                            chatStore.switchSession(session.id);
                                            setShowSidebar(false);
                                        }}
                                        className={`w-full text-left p-3 rounded-xl text-sm transition-colors flex items-center gap-3 group relative ${currentSessionId === session.id
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <MessageSquare size={16} className={currentSessionId === session.id ? 'text-blue-500' : 'text-gray-400'} />
                                        <span className="truncate flex-1">{session.title}</span>
                                        <div
                                            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded transition-all"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                chatStore.deleteSession(session.id);
                                            }}
                                        >
                                            <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                                <button
                                    onClick={() => {
                                        navigate('/home');
                                        setShowSidebar(false);
                                    }}
                                    className="flex items-center gap-3 p-3 text-gray-600 hover:text-gray-900 w-full hover:bg-white rounded-xl transition-all"
                                >
                                    <Home size={18} />
                                    <span className="font-medium">返回首页</span>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
