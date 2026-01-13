import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Utensils } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// Stores
import { useBodyStore } from '../stores/useBodyStore'
import { usePeriodStore } from '../stores/usePeriodStore'
import { useMedStore } from '../stores/useMedStore'

// Components
import { HealthScoreCard } from '../components/insight/HealthScoreCard'
import { ThyroidTrendChart } from '../components/charts/ThyroidTrendChart'
import { AnemiaTrendChart } from '../components/charts/AnemiaTrendChart'
import { MultiDimensionAnalysis } from '../components/charts/MultiDimensionChart'
import { CyclePeriodAnalysis } from '../components/charts/CycleAnalysisChart'
import { TodaySnapshot } from '../components/insight/TodaySnapshot'
import { AIAnalysis } from '../components/insight/AIAnalysis'
import { InsightCards } from '../components/insight/InsightCards'
import { FileBarChart } from 'lucide-react'

// Empty State Component
const EmptyChartState = ({ title, message }: { title: string, message: string }) => (
    <div className="bg-white rounded-[24px] p-8 mx-4 mb-4 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center min-h-[200px]">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
            <FileBarChart className="text-gray-300" size={24} />
        </div>
        <h3 className="text-sm font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-xs text-gray-400 max-w-[200px]">{message}</p>
    </div>
)

// Calculation utilities
import { calculateMultiDimensionData, calculateCycleImpactData } from '../lib/insightCalculations'

export function BodyInsight() {
    const navigate = useNavigate()
    const { logs, labHistory } = useBodyStore()
    const { getCurrentPeriod, isInPeriod, records: periodRecords, cycleLength } = usePeriodStore()
    const { isTakenToday } = useMedStore()

    // 1. Prepare Today's Data for Snapshot
    const todayStr = new Date().toISOString().split('T')[0]
    const todayLog = logs[todayStr]
    const currentPeriod = getCurrentPeriod()
    const isPeriod = isInPeriod() // Use new isInPeriod() method

    const snapshotProps = {
        mood: todayLog?.mood,
        symptoms: todayLog?.symptoms,
        periodDay: todayLog?.periodDay || (currentPeriod ? Math.ceil((new Date().getTime() - new Date(currentPeriod.startDate).getTime()) / (1000 * 3600 * 24)) + 1 : undefined),
        isPeriod,
        medsTaken: isTakenToday() // Real data from med store
    }

    // 3. Calculate Multi-Dimension and Cycle Impact Data
    const multiDimensionData = useMemo(() =>
        calculateMultiDimensionData(labHistory, logs),
        [labHistory, logs]
    )

    const cycleImpactData = useMemo(() =>
        calculateCycleImpactData(labHistory, periodRecords, cycleLength),
        [labHistory, periodRecords, cycleLength]
    )

    // 2. Transform Lab History for Charts
    const { realThyroidData, realAnemiaData } = useMemo(() => {
        if (labHistory.length === 0) return { realThyroidData: [], realAnemiaData: [] }

        const sortedHistory = [...labHistory].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

        const thyroid = sortedHistory.map(h => ({
            date: h.date.slice(5), // YYYY-MM-DD -> MM-DD
            TSH: h.values?.tsh || 0,
            FT3: h.values?.ft3 || 0,
            FT4: h.values?.ft4 || 0
        })).filter(d => d.TSH > 0) // Filter empty entries

        const anemia = sortedHistory.map(h => ({
            date: h.date.slice(5),
            hemoglobin: h.values?.hemoglobin || 0,
            ferritin: h.values?.ferritin || 0,
            b12: h.values?.b12 || 0
        })).filter(d => d.hemoglobin > 0 || d.ferritin > 0)

        return {
            realThyroidData: thyroid.length > 0 ? thyroid : [], // Was mockThyroid
            realAnemiaData: anemia.length > 0 ? anemia : []   // Was mockAnemia
        }
    }, [labHistory])

    return (
        <motion.div
            className="min-h-screen bg-[#F9FAFB] pb-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="flex items-center justify-between px-4 h-14 pt-[env(safe-area-inset-top)]">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors"
                    >
                        <ChevronLeft size={24} className="text-gray-700" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">洞察中心</h1>
                    {/* Removed share button */}
                    <div className="w-10" />
                </div>
            </header>

            <div className="pt-2">
                {/* 1. Health Score - Restored as per user request */}
                <HealthScoreCard />

                {/* 2. Thyroid Charts - 甲状腺指标 */}
                {realThyroidData.length > 0 ? (
                    <ThyroidTrendChart data={realThyroidData} />
                ) : (
                    <EmptyChartState
                        title="甲状腺趋势分析"
                        message="暂无数据，请在首页或档案中添加您的第一次甲功检查记录"
                    />
                )}

                {/* 3. Anemia Charts - 贫血相关指标 */}
                {realAnemiaData.length > 0 ? (
                    <AnemiaTrendChart data={realAnemiaData} />
                ) : (
                    <EmptyChartState
                        title="贫血指标追踪"
                        message="记录血红蛋白等指标，AI将为您生成趋势分析"
                    />
                )}

                {/* 4. Multi Dimension Analysis - Labs vs Mood */}
                {multiDimensionData.length > 0 ? (
                    <MultiDimensionAnalysis data={multiDimensionData} />
                ) : (
                    <EmptyChartState
                        title="多维健康关联"
                        message="持续记录心情与体征，发现影响健康的潜在规律"
                    />
                )}

                {/* 5. Cycle Analysis - Labs vs Cycle Day */}
                {cycleImpactData.length > 0 ? (
                    <CyclePeriodAnalysis data={cycleImpactData} />
                ) : (
                    <EmptyChartState
                        title="生理周期影响"
                        message="结合经期记录，分析激素水平的周期性变化"
                    />
                )}

                {/* 6. Today Snapshot - REAL DATA */}
                <TodaySnapshot
                    {...snapshotProps}
                    onCardClick={(cardType) => {
                        if (cardType === 'meds') navigate('/settings/medications');
                        else if (cardType === 'mood') navigate('/entry?tab=mood');
                        else if (cardType === 'symptoms') navigate('/entry?tab=symptoms');
                        else if (cardType === 'period') navigate('/period');
                    }}
                />

                {/* 7. AI Analysis */}
                <AIAnalysis />

                {/* 8. Insight Cards */}
                <InsightCards />

                {/* 9. Diet Section Entry - Premium & Dynamic */}
                <motion.div
                    className="mx-4 mb-6 -mt-14"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                >
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/diet')} // New Route
                        className="w-full bg-white rounded-[24px] p-5 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] relative overflow-hidden group text-left"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm">
                                    <Utensils size={20} />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-gray-900">精准食补方案</h3>
                                    <p className="text-xs text-gray-500 font-medium mt-0.5">针对甲减与贫血的科学饮食</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                <ChevronLeft className="rotate-180" size={16} />
                            </div>
                        </div>

                        {/* Recommendation Preview */}
                        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 flex items-center gap-3 border border-emerald-100/50">
                            <div className="bg-white px-2 py-1 rounded-md text-[10px] font-bold text-emerald-700 shadow-sm">
                                今日推荐
                            </div>
                            <span className="text-xs font-medium text-emerald-800">
                                巴西坚果 - <span className="opacity-80">补充核心微量元素硒</span>
                            </span>
                        </div>
                    </motion.button>
                </motion.div>

                {/* 9. Diet Section Old (Removed or Kept as redundant? Removing since we have a dedicated page now) */}
                {/* <DietSection /> */}

                {/* Medical Disclaimer */}
                <div className="mx-4 mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                    <p className="text-xs text-amber-800 leading-relaxed">
                        <span className="font-bold">⚠️ 医学免责声明：</span>
                        本应用提供的健康洞察仅供参考，不能替代专业医疗诊断、治疗或医嘱。所有分析结果基于算法模型，可能存在误差。如有任何健康问题，请咨询持证医疗专业人士。
                    </p>
                </div>

                {/* Bottom Spacer */}
                <div className="h-8 flex items-center justify-center">
                    <span className="text-[10px] text-gray-300 font-medium tracking-widest">NUANDIE HEALTH INTELLIGENCE</span>
                </div>
            </div>
        </motion.div >
    )
}
