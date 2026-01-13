import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useBodyStore } from '../../stores/useBodyStore';

export function AIAnalysis() {
    const { aiInsight, isGeneratingInsight } = useBodyStore();
    const [expanded, setExpanded] = useState<string | null>('hormone');

    const toggle = (id: string) => setExpanded(expanded === id ? null : id);

    // Loading State
    if (isGeneratingInsight) {
        return (
            <motion.div
                className="mx-4 mb-8 bg-white/50 backdrop-blur-sm rounded-[24px] p-6 border border-purple-100 flex flex-col items-center justify-center text-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-purple-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
                    <Sparkles size={32} className="text-purple-500 relative z-10 animate-bounce" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800">AI 专家组正在会诊...</h3>
                    <p className="text-xs text-gray-500 mt-1">正在综合分析化验单、历史趋势与生活方式</p>
                </div>
            </motion.div>
        )
    }

    // Empty State
    if (!aiInsight) {
        return (
            <motion.div
                className="mx-4 mb-8 bg-white/50 border border-dashed border-gray-200 rounded-[24px] p-6 flex flex-col items-center justify-center text-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Sparkles size={18} className="text-gray-400" />
                </div>
                <p className="text-sm font-bold text-gray-600">暂无 AI 深度洞察</p>
                <p className="text-xs text-gray-400">上传化验单后，AI 将为您生成全方位健康报告</p>
            </motion.div>
        )
    }

    return (
        <motion.div
            className="mx-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-md shadow-purple-200">
                        <Sparkles size={14} className="text-white" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">AI专家分析</h2>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">
                    生成于 {new Date(aiInsight.generatedAt).toLocaleDateString()}
                </span>
            </div>

            {/* Top Summary */}
            <div className="bg-gradient-to-r from-purple-50 via-white to-pink-50 rounded-[24px] p-5 border border-purple-100/50 mb-4 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100/50 rounded-full blur-2xl -mr-8 -mt-8"></div>

                <h3 className="text-sm font-bold text-purple-900 mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
                    近期主要发现
                </h3>
                <ul className="space-y-2.5 relative z-10">
                    {aiInsight.summary.map((item, i) => (
                        <li key={i} className="flex gap-2 text-xs text-purple-900/80 font-medium leading-relaxed">
                            <span className="text-purple-500 font-bold mt-0.5">✓</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Accordions */}
            <div className="space-y-3">
                {/* 1. Endocrine */}
                <AnalysisItem
                    id="hormone"
                    title="内分泌平衡分析"
                    icon="🔬"
                    isOpen={expanded === 'hormone'}
                    onClick={() => toggle('hormone')}
                    color="text-blue-600"
                    bgColor="bg-blue-50"
                >
                    <div className="space-y-3">
                        <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100">
                            <p className="text-xs text-gray-600 leading-relaxed mb-1 font-medium">{aiInsight.endocrine.status}</p>
                        </div>
                        <div className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                                <Sparkles size={10} className="text-blue-600" />
                            </div>
                            <p className="text-xs font-bold text-blue-700 leading-relaxed">{aiInsight.endocrine.advice}</p>
                        </div>
                    </div>
                </AnalysisItem>

                {/* 2. Nutrition */}
                <AnalysisItem
                    id="nutrition"
                    title="营养状态评估"
                    icon="🍎"
                    isOpen={expanded === 'nutrition'}
                    onClick={() => toggle('nutrition')}
                    color="text-green-600"
                    bgColor="bg-green-50"
                >
                    <div className="space-y-4">
                        {aiInsight.nutrition.sufficient.length > 0 && (
                            <div className="flex gap-2 items-center text-xs">
                                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold text-[10px]">充足</span>
                                <span className="text-gray-600">{aiInsight.nutrition.sufficient.join(' · ')}</span>
                            </div>
                        )}

                        {aiInsight.nutrition.needMore.length > 0 && (
                            <div className="flex gap-2 items-start text-xs">
                                <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold text-[10px] shrink-0">需补充</span>
                                <p className="text-gray-600 leading-relaxed">
                                    {aiInsight.nutrition.needMore.join(' · ')}
                                    <span className="block mt-1 text-gray-400 text-[10px]">建议摄入: {aiInsight.nutrition.recommended.join('、')}</span>
                                </p>
                            </div>
                        )}
                    </div>
                </AnalysisItem>

                {/* 3. Lifestyle */}
                <AnalysisItem
                    id="lifestyle"
                    title="生活方式建议"
                    icon="🏃"
                    isOpen={expanded === 'lifestyle'}
                    onClick={() => toggle('lifestyle')}
                    color="text-indigo-600"
                    bgColor="bg-indigo-50"
                >
                    <ul className="space-y-2">
                        {aiInsight.lifestyle.map((tip, i) => (
                            <li key={i} className="flex gap-2 text-xs text-gray-600 leading-relaxed">
                                <span className="text-indigo-400 mt-0.5">•</span>
                                {tip}
                            </li>
                        ))}
                    </ul>
                </AnalysisItem>

                {/* 4. Food Therapy (New) */}
                <AnalysisItem
                    id="food"
                    title="精准食补方案"
                    icon="🍲"
                    isOpen={expanded === 'food'}
                    onClick={() => toggle('food')}
                    color="text-orange-600"
                    bgColor="bg-orange-50"
                >
                    <div className="grid grid-cols-1 gap-2">
                        {aiInsight.foodTherapy.map((item, i) => (
                            <div key={i} className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 flex justify-between items-center">
                                <span className="font-bold text-sm text-gray-800">{item.food}</span>
                                <span className="text-[10px] text-orange-600 font-medium px-2 py-1 bg-white rounded-full shadow-sm">{item.benefit}</span>
                            </div>
                        ))}
                    </div>
                </AnalysisItem>

            </div>
        </motion.div>
    );
}

function AnalysisItem({ id, title, icon, isOpen, onClick, children, color, bgColor }: any) {
    return (
        <motion.div
            className="bg-white rounded-[20px] p-0 border border-gray-100 shadow-sm overflow-hidden"
            whileTap={{ scale: 0.98 }}
        >
            <div
                className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
                onClick={onClick}
            >
                <div className="flex items-center gap-3">
                    <span className={`text-xl ${bgColor} w-10 h-10 rounded-full flex items-center justify-center`}>{icon}</span>
                    <span className="font-bold text-sm text-gray-800">{title}</span>
                </div>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown size={18} className="text-gray-400" />
                </motion.div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                    >
                        <div className="px-4 pb-5 pt-0">
                            <div className="h-px bg-gray-50 mb-4"></div>
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
