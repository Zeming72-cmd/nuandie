import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useBodyStore } from '../../stores/useBodyStore';
import { useMoodStore } from '../../stores/useMoodStore';
import { calculateThyroidScore, calculateNutritionScore } from '../../data/mockInsightData';
import { calculateMentalScore, calculateHealthTrend } from '../../lib/insightCalculations';
import type { TrendDirection } from '../../lib/insightCalculations';
import { useMemo } from 'react';

export function HealthScoreCard() {
    const { labs, labHistory } = useBodyStore();
    const moodRecords = useMoodStore(state => state.records);

    // Calculate dynamic scores based on lab values
    const thyroidScore = calculateThyroidScore({
        tsh: labs?.tsh,
        ft3: labs?.ft3,
        ft4: labs?.ft4,
    });

    const nutritionScore = calculateNutritionScore({
        ferritin: labs?.ferritin,
        hemoglobin: labs?.hemoglobin,
        b12: labs?.b12,
    });

    // Mental score from mood records (last 14 days)
    const mentalScore = useMemo(() => {
        const recentMoods = moodRecords.filter(r => {
            const recordDate = new Date(r.timestamp);
            const cutoff = new Date();
            cutoff.setDate(cutoff.getDate() - 14);
            return recordDate >= cutoff;
        });
        return calculateMentalScore(recentMoods);
    }, [moodRecords]);

    // Overall score = weighted average
    const overallScore = Math.round((thyroidScore * 0.4) + (nutritionScore * 0.35) + (mentalScore * 0.25));

    // Determine trend from lab history comparison
    const trend: TrendDirection = useMemo(() =>
        calculateHealthTrend(labHistory),
        [labHistory]
    );

    // Initial State Check (No Data)
    const hasData = overallScore > 0;

    // Circumference = 2 * PI * r (r=54 -> 339.29)
    const circumference = 339.29;
    const offset = hasData ? circumference - (overallScore / 100) * circumference : circumference;

    const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
    const trendColor = !hasData ? 'text-gray-400 bg-gray-50' : trend === 'up' ? 'text-green-600 bg-green-50' : trend === 'down' ? 'text-red-600 bg-red-50' : 'text-gray-600 bg-gray-50';
    const trendText = !hasData ? '暂无趋势' : trend === 'up' ? '持续改善中' : trend === 'down' ? '需要关注' : '保持稳定';

    return (
        <motion.div
            className="mx-4 mt-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className="relative flex justify-center items-center mb-6">
                {/* SVG Circle */}
                <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 120 120">
                    {/* Background Track */}
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="#F3F4F6"
                        strokeWidth="8"
                    />
                    {/* Gradient Defs */}
                    <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                    </defs>
                    {/* Progress Circle */}
                    <motion.circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke={hasData ? "url(#scoreGradient)" : "transparent"}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>

                {/* Center Content */}
                <div className="absolute flex flex-col items-center justify-center">
                    <motion.div
                        className="text-5xl font-bold text-gray-900 tracking-tighter"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring" }}
                    >
                        {hasData ? overallScore : '--'}
                    </motion.div>
                    <span className="text-xs text-gray-400 font-medium mt-1">健康评分</span>

                    <motion.div
                        className={`flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full ${trendColor}`}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <TrendIcon size={12} />
                        <span className="text-[10px] font-bold">
                            {trendText}
                        </span>
                    </motion.div>
                </div>
            </div>

            {/* Score Breakdown Widget */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 grid grid-cols-3 gap-4 text-center">
                <div>
                    <div className="text-[10px] text-gray-400 mb-1">甲状腺</div>
                    <div className="text-sm font-bold text-gray-900">
                        {thyroidScore > 0 ? thyroidScore : '--'}
                        <span className="text-[10px] text-gray-300 font-normal">/100</span>
                    </div>
                </div>
                <div className="border-l border-r border-gray-100">
                    <div className="text-[10px] text-gray-400 mb-1">营养</div>
                    <div className="text-sm font-bold text-gray-900">
                        {nutritionScore > 0 ? nutritionScore : '--'}
                        <span className="text-[10px] text-gray-300 font-normal">/100</span>
                    </div>
                </div>
                <div>
                    <div className="text-[10px] text-gray-400 mb-1">心理</div>
                    <div className="text-sm font-bold text-gray-900">
                        {mentalScore > 0 ? mentalScore : '--'}
                        <span className="text-[10px] text-gray-300 font-normal">/100</span>
                    </div>
                </div>
            </div>

            {/* Score Explanation */}
            <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                <p className="text-[10px] text-blue-600/80 leading-relaxed">
                    <strong>评分说明：</strong>甲状腺评分基于 TSH/FT3/FT4 化验值；营养评分基于铁蛋白、血红蛋白、B12 等指标；心理评分基于心情记录。
                </p>
            </div>
        </motion.div>
    );
}
