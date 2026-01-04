import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft, Share2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

// Components
import { VitalityRing } from '../components/insight/VitalityRing'
import { DailyMetrics } from '../components/insight/DailyMetrics'
import { DietaryCard } from '../components/insight/DietaryCard'
import { LabLineChart } from '../components/insight/LabLineChart'

// Stores
import { useBodyStore } from '../stores/useBodyStore'
import { useMedStore } from '../stores/useMedStore'
import { usePeriodStore } from '../stores/usePeriodStore'
import { cn } from '../lib/utils'

export function BodyInsight() {
    // 1. Aggregate Data
    const { labs, labHistory, getLogToday } = useBodyStore()
    const { isTakenToday } = useMedStore()
    const { getCurrentPeriod, getNextPrediction } = usePeriodStore()

    // Mock history if empty (handled by store init, but safety check)
    const history = labHistory.length > 0 ? labHistory : []

    // Derived safely
    const labData = labs || {} // Latest
    const dailyLog = getLogToday() || {}
    const isTaken = isTakenToday()

    const medStatus = {
        taken: isTaken ? 1 : 0,
        total: 1,
        allTaken: isTaken
    }

    const currentPeriod = getCurrentPeriod()
    const prediction = getNextPrediction()

    // 2. Logic Engine: Calculate Status & Score
    let healthScore = 85
    let statusDesc = "整体平稳，继续保持"
    let status: 'stable' | 'fluctuating' | 'needs_attention' = 'stable'

    if (!medStatus.allTaken && medStatus.total > 0) {
        healthScore -= 10
        statusDesc = "记得按时服药，维持血药浓度稳定"
    }
    if (dailyLog.symptoms && dailyLog.symptoms.length > 0) {
        healthScore -= (dailyLog.symptoms.length * 5)
        status = 'fluctuating'
        statusDesc = "身体发出了一些信号，注意休息"
    }
    if (dailyLog.mood === 'anxious' || dailyLog.mood === 'low') {
        healthScore -= 5
        if (status === 'stable') statusDesc = "情绪波动可能会影响甲状腺激素"
    }
    if (labData.tsh && (labData.tsh > 4.2 || labData.tsh < 0.27)) {
        healthScore -= 15
        status = 'needs_attention'
        statusDesc = "甲功指标异常，请关注饮食和复查"
    }

    // 3. AI & Diet Rules
    const generateAiSummary = () => {
        const parts = []
        if (labData.tsh) parts.push(`最新 TSH 为 ${labData.tsh}，`)
        if (history.length > 1) {
            const prev = history[history.length - 2].values
            if (prev.tsh && labData.tsh) {
                if (labData.tsh > prev.tsh) parts.push(`较上次呈上升趋势。`)
                else parts.push(`较上次有所回落。`)
            }
        }
        if (dailyLog.symptoms?.includes('fatigue')) parts.push("伴随疲劳感，可能是代谢减慢的信号。")
        else if (dailyLog.mood === 'stable') parts.push("目前情绪稳定，有助于内分泌平衡。")

        if (parts.length === 0) return "暂无足够数据进行智能分析，请完善今日记录。"
        return parts.join("") + " 建议维持低碘饮食，适量补充硒元素。"
    }

    const dietRules = {
        recommend: [
            { name: "巴西栗", reason: "超级硒源 (T4->T3转化)" },
            { name: "红肉/猪肝", reason: "补铁 (提升血红蛋白)" }
        ],
        avoid: [
            { name: "生十字花科", reason: "抑制碘吸收" },
            { name: "浓茶", reason: "影响铁吸收" }
        ]
    }

    const periodText = currentPeriod
        ? `经期第 ${Math.ceil((new Date().getTime() - new Date(currentPeriod.startDate).getTime()) / (86400000)) + 1} 天`
        : prediction
            ? `预测 ${Math.ceil((prediction.startDate.getTime() - new Date().getTime()) / 86400000)} 天后`
            : "暂无周期数据"

    // Tab State for Lab Section
    const [labTab, setLabTab] = useState<'thyroid' | 'anemia'>('thyroid')
    const [expandedChart, setExpandedChart] = useState<string | null>(null)

    const toggleChart = (key: string) => {
        setExpandedChart(expandedChart === key ? null : key)
    }

    return (
        <motion.div
            className="min-h-screen bg-[#F5F4F2] pb-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Header */}
            <div className="pt-12 px-6 flex justify-between items-center mb-4">
                <Link to="/" className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-black/5 transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--text-tertiary)]">
                    INSIGHT PRO
                </div>
                <button className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-black/5 transition-colors">
                    <Share2 size={20} />
                </button>
            </div>

            {/* 1. Vitality Ring */}
            <section className="mb-6">
                <VitalityRing
                    score={Math.max(0, healthScore)}
                    status={status}
                    description={statusDesc}
                />
            </section>

            {/* 2. Medical Analysis Section (New) */}
            <section className="px-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">医疗指标分析</h3>
                    <Link to="/entry/lab" className="text-xs text-[var(--primary)] font-medium bg-white px-3 py-1 rounded-full shadow-sm">
                        + 录入化验单
                    </Link>
                </div>

                {/* Tab Switcher */}
                <div className="flex p-1 bg-gray-200/50 rounded-xl mb-4">
                    <button
                        onClick={() => setLabTab('thyroid')}
                        className={cn("flex-1 py-2 rounded-lg text-xs font-bold transition-all", labTab === 'thyroid' ? "bg-white text-[var(--text-primary)] shadow-sm" : "text-gray-400")}
                    >
                        甲状腺功能
                    </button>
                    <button
                        onClick={() => setLabTab('anemia')}
                        className={cn("flex-1 py-2 rounded-lg text-xs font-bold transition-all", labTab === 'anemia' ? "bg-white text-[var(--text-primary)] shadow-sm" : "text-gray-400")}
                    >
                        贫血与营养
                    </button>
                </div>

                {/* Metrics Grid */}
                <div className="space-y-3">
                    {labTab === 'thyroid' && (
                        <>
                            <LabMetricRow
                                label="TSH (促甲状腺激素)"
                                value={labData.tsh}
                                unit="mIU/L"
                                min={0.27} max={4.2}
                                history={history}
                                dataKey="tsh"
                                isExpanded={expandedChart === 'tsh'}
                                onToggle={() => toggleChart('tsh')}
                            />
                            <LabMetricRow
                                label="FT3 (游离三碘甲状腺原氨酸)"
                                value={labData.ft3}
                                unit="pmol/L"
                                min={3.1} max={6.8}
                                history={history}
                                dataKey="ft3"
                                isExpanded={expandedChart === 'ft3'}
                                onToggle={() => toggleChart('ft3')}
                            />
                            <LabMetricRow
                                label="FT4 (游离甲状腺素)"
                                value={labData.ft4}
                                unit="pmol/L"
                                min={12} max={22}
                                history={history}
                                dataKey="ft4"
                                isExpanded={expandedChart === 'ft4'}
                                onToggle={() => toggleChart('ft4')}
                            />
                        </>
                    )}

                    {labTab === 'anemia' && (
                        <>
                            <LabMetricRow
                                label="Ferritin (铁蛋白)"
                                value={labData.ferritin}
                                unit="ng/mL"
                                min={30} max={400}
                                history={history}
                                dataKey="ferritin"
                                isExpanded={expandedChart === 'ferritin'}
                                onToggle={() => toggleChart('ferritin')}
                            />
                            <LabMetricRow
                                label="Vitamin B12"
                                value={labData.b12}
                                unit="pg/mL"
                                min={200} max={900}
                                history={history}
                                dataKey="b12"
                                isExpanded={expandedChart === 'b12'}
                                onToggle={() => toggleChart('b12')}
                            />
                            <LabMetricRow
                                label="Hemoglobin (血红蛋白)"
                                value={labData.hemoglobin}
                                unit="g/L"
                                min={110} max={150}
                                history={history}
                                dataKey="hemoglobin"
                                isExpanded={expandedChart === 'hemoglobin'}
                                onToggle={() => toggleChart('hemoglobin')}
                            />
                        </>
                    )}
                </div>
            </section>

            {/* 3. Daily Biometrics */}
            <section className="px-6 mb-8">
                <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3">今日身体快照</h3>
                <DailyMetrics
                    medTaken={medStatus.allTaken}
                    mood={dailyLog.mood || ''}
                    symptoms={dailyLog.symptoms || []}
                    periodPhase={periodText}
                />
            </section>

            {/* 4. AI & Diet */}
            <section className="px-6 mb-8">
                <div className="bg-gradient-to-br from-[#E6E6FA] to-white rounded-2xl p-5 border border-white/60 shadow-sm relative overflow-hidden mb-6">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-200/30 rounded-full blur-2xl -mr-8 -mt-8" />
                    <div className="flex items-center gap-2 mb-2 relative z-10">
                        <Sparkles size={16} className="text-purple-500" />
                        <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">专家综合分析</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium relative z-10">
                        {generateAiSummary()}
                    </p>
                </div>

                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">精准食补方案</h3>
                    <Link to="/food" className="text-xs text-gray-400">查看更多</Link>
                </div>
                <DietaryCard
                    recommend={dietRules.recommend}
                    avoid={dietRules.avoid}
                />
            </section>
        </motion.div>
    )
}

// Sub-component for a Row
function LabMetricRow({ label, value, unit, min, max, history, dataKey, isExpanded, onToggle }: any) {
    // Generate simple data for chart
    const chartData = history.map((h: any) => ({
        date: h.date,
        value: h.values[dataKey] || 0
    })).filter((d: any) => d.value > 0)

    const isAbnormal = value < min || value > max

    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 overflow-hidden text-left" onClick={onToggle}>
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-gray-500">{label}</h4>
                        {isAbnormal && <span className="w-2 h-2 rounded-full bg-rose-500" />}
                    </div>
                    <div className="flex items-baseline gap-1 mt-1">
                        <span className={cn("text-xl font-mono font-bold", isAbnormal ? "text-rose-500" : "text-gray-800")}>
                            {value || '-'}
                        </span>
                        <span className="text-xs text-gray-400">{unit}</span>
                    </div>
                </div>
                <div className="text-gray-300">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pt-4"
                    >
                        <LabLineChart
                            data={chartData}
                            min={min}
                            max={max}
                            unit={unit}
                            color={isAbnormal ? "#F43F5E" : "#10B981"}
                        />
                        <div className="mt-2 text-[10px] text-gray-400 text-center">
                            参考范围: {min} - {max}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
