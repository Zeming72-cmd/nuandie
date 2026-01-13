import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
    Activity, Heart, Calendar, Smile, Droplets,
    ArrowUp, ArrowDown, Minus
} from 'lucide-react'
import { cn } from '../lib/utils'
import { AppShell, Card, Button } from '../components/base'
import { useMoodStore } from '../stores/useMoodStore'
import { usePeriodStore } from '../stores/usePeriodStore'
import { useBodyStore } from '../stores/useBodyStore'
import { generateMoodTrendData, aggregateSymptoms } from '../lib/insightCalculations'
import { useMemo } from 'react'

export function Data() {
    const moodRecords = useMoodStore(state => state.records)
    const lastMood = moodRecords[0]?.mood
    const { getNextPrediction } = usePeriodStore()
    const { logs } = useBodyStore()
    const prediction = getNextPrediction()

    const daysUntilPeriod = prediction
        ? Math.ceil((prediction.startDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
        : null

    // Generate real mood trend data from store
    const moodTrendData = useMemo(() =>
        generateMoodTrendData(moodRecords),
        [moodRecords]
    )

    // Aggregate real symptom data from logs
    const symptomStats = useMemo(() =>
        aggregateSymptoms(logs, 30),
        [logs]
    )

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    }

    const item: Variants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 28 } }
    }

    return (
        <AppShell className="bg-[var(--bg-warm)]">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-6"
            >
                {/* Header */}
                <motion.header variants={item} className="flex flex-col gap-1 pt-4">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                        <span className="text-[var(--text-xs)] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                            Health Dashboard
                        </span>
                    </div>
                    <h1 className="text-[var(--text-2xl)] font-bold text-[var(--text)]">数据全览</h1>
                </motion.header>

                {/* 1. Key Metrics Grid */}
                <motion.div variants={item} className="grid grid-cols-2 gap-3">
                    {/* Mood Metric */}
                    <Card padding="md" variant="strong" className="flex flex-col justify-between min-h-[120px] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-rose-200/20 rounded-full blur-xl -mr-4 -mt-4" />

                        <div className="flex items-center gap-2 text-[var(--text-light)] mb-2 relative z-10">
                            <Heart size={16} className="text-rose-400" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">今日心情</span>
                        </div>
                        <div className="flex items-end justify-between relative z-10">
                            <div>
                                <p className="text-2xl font-bold text-[var(--text)]">{lastMood || '-'}</p>
                                <p className="text-[10px] text-[var(--text-muted)]">点击记录</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 shadow-sm">
                                <Smile size={18} />
                            </div>
                        </div>
                    </Card>

                    {/* Period Metric */}
                    <Link to="/period">
                        <Card padding="md" variant="strong" className="flex flex-col justify-between min-h-[120px] h-full group hover:bg-[var(--glass-bg-hover)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-orange-200/20 rounded-full blur-xl -mr-4 -mt-4" />

                            <div className="flex items-center gap-2 text-[var(--text-light)] mb-2 relative z-10">
                                <Calendar size={16} className="text-orange-400" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">经期预测</span>
                            </div>
                            <div className="flex items-end justify-between relative z-10">
                                <div>
                                    <p className="text-2xl font-bold text-[var(--text)]">
                                        {daysUntilPeriod !== null ? `${daysUntilPeriod}天` : '-'}
                                    </p>
                                    <p className="text-[10px] text-[var(--text-muted)]">后到来</p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-400 shadow-sm">
                                    <Droplets size={18} />
                                </div>
                            </div>
                        </Card>
                    </Link>
                </motion.div>

                {/* 2. Mood Trend Chart */}
                <motion.div variants={item}>
                    <Card padding="lg">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[var(--text-base)] font-bold text-[var(--text)] flex items-center gap-2">
                                <Activity size={18} className="text-[var(--primary)]" />
                                心情趋势
                            </h3>
                            <button className="text-[10px] font-bold text-[var(--text-light)] bg-white/50 px-3 py-1 rounded-full border border-white/60">
                                本周
                            </button>
                        </div>

                        {/* CHART CONTAINER - Inner Layer for Readability */}
                        <div className="bg-white/40 rounded-xl p-4 border border-white/50 shadow-inner">
                            <div className="flex items-end justify-between h-28 gap-3 px-2">
                                {moodTrendData.map((item, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className="relative w-full h-full flex items-end justify-center">
                                            <div
                                                className={cn(
                                                    "w-2 rounded-full transition-all duration-500 ease-out group-hover:scale-110",
                                                    item.value >= 4 ? "bg-[var(--primary)] shadow-[0_0_10px_var(--primary-light)]"
                                                        : item.value >= 3 ? "bg-[var(--secondary)]"
                                                            : item.value > 0 ? "bg-rose-300"
                                                                : "bg-gray-200"
                                                )}
                                                style={{ height: `${item.value * 20}%` }}
                                            />
                                        </div>
                                        <span className="text-[9px] font-bold text-[var(--text-muted)]">{item.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* 3. Symptom Tracker List */}
                <motion.div variants={item}>
                    <Card padding="none" className="overflow-hidden">
                        <div className="p-5 border-b border-[var(--glass-border)] flex items-center justify-between">
                            <h3 className="text-[var(--text-base)] font-bold text-[var(--text)]">症状统计</h3>
                            <Button variant="ghost" size="sm" className="h-8 text-[var(--primary)] text-[var(--text-xs)]">
                                查看全部
                            </Button>
                        </div>
                        <div className="divide-y divide-[var(--glass-border)] bg-white/30">
                            {symptomStats.length > 0 ? symptomStats.map((symptom, i) => (
                                <div key={i} className="flex items-center justify-between p-4 hover:bg-white/40 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[var(--secondary)]" />
                                        <span className="text-[var(--text-sm)] font-medium text-[var(--text)]">{symptom.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[var(--text-sm)] font-bold text-[var(--text)]">{symptom.count}次</span>
                                        <div className={cn(
                                            "w-5 h-5 rounded-full flex items-center justify-center text-[10px]",
                                            symptom.trend === 'down' ? "bg-emerald-100 text-emerald-600"
                                                : symptom.trend === 'up' ? "bg-rose-100 text-rose-600"
                                                    : "bg-stone-100 text-stone-500"
                                        )}>
                                            {symptom.trend === 'down' ? <ArrowDown size={10} />
                                                : symptom.trend === 'up' ? <ArrowUp size={10} />
                                                    : <Minus size={10} />}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-4 text-center text-[var(--text-muted)] text-sm">暂无症状记录</div>
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* Footer Tip */}
                <motion.div variants={item} className="pb-4">
                    <Card padding="md" className="bg-[var(--primary)]/5 border-none">
                        <div className="flex gap-3">
                            <div className="text-[var(--primary)] mt-0.5">
                                <Activity size={18} />
                            </div>
                            <div>
                                <h4 className="text-[var(--text-sm)] font-bold text-[var(--primary-dark)] mb-1">健康提示</h4>
                                <p className="text-[var(--text-xs)] text-[var(--text-light)] leading-relaxed">
                                    此阶段情绪较为稳定，适合进行适量的户外运动，保持良好的作息习惯。
                                </p>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>
        </AppShell>
    )
}
