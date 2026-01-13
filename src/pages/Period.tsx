import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
    ChevronLeft,
    Calendar as CalendarIcon,
    Droplets,
    ChevronRight,
    TrendingUp,
    Plus,
    X,
    Check,
    Activity
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePeriodStore, PERIOD_SYMPTOMS } from '../stores/usePeriodStore'
import { cn } from '../lib/utils'
import { ConfirmModal } from '../components/common/Modal'

type ViewMode = 'calendar' | 'new-period' | 'history'

export function Period() {
    const {
        records,
        startPeriod,
        endPeriod,
        deletePeriod,
        getCurrentPeriod,
        getNextPrediction,
        getStats
    } = usePeriodStore()

    const currentPeriod = getCurrentPeriod()
    const prediction = getNextPrediction()
    const stats = getStats()

    const [viewMode, setViewMode] = useState<ViewMode>('calendar')
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [selectedFlow, setSelectedFlow] = useState<'light' | 'medium' | 'heavy'>('medium')
    const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
    const [deletingRecordId, setDeletingRecordId] = useState<string | null>(null)

    // Calendar logic
    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
    const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

    const today = new Date()
    const currentMonth = selectedDate.getMonth()
    const currentYear = selectedDate.getFullYear()
    const daysInMonth = getDaysInMonth(currentYear, currentMonth)
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

    const handleMonthChange = (offset: number) => {
        const newDate = new Date(selectedDate)
        newDate.setMonth(newDate.getMonth() + offset)
        setSelectedDate(newDate)
    }

    const isPeriodDay = (day: number) => {
        const dateStr = new Date(currentYear, currentMonth, day).toISOString().split('T')[0]
        return records.some(r => {
            if (!r.endDate) {
                const today = new Date().toISOString().split('T')[0]
                return r.startDate <= dateStr && dateStr <= today
            }
            return r.startDate <= dateStr && r.endDate >= dateStr
        })
    }

    const isPredictionDay = (day: number) => {
        if (!prediction) return false
        const date = new Date(currentYear, currentMonth, day)
        const dateStr = date.toISOString().split('T')[0]
        const predStartStr = prediction.startDate.toISOString().split('T')[0]
        const predEndStr = prediction.endDate.toISOString().split('T')[0]
        return dateStr >= predStartStr && dateStr <= predEndStr
    }

    const handleStartPeriod = () => {
        const dateStr = selectedDate.toISOString().split('T')[0]
        startPeriod(selectedFlow, selectedSymptoms, dateStr)
        setSelectedSymptoms([])
        setSelectedFlow('medium')
        setViewMode('calendar')
    }

    const handleEndCurrentPeriod = () => {
        if (currentPeriod) {
            endPeriod(currentPeriod.id)
        }
    }

    const toggleSymptom = (symptom: string) => {
        setSelectedSymptoms(prev =>
            prev.includes(symptom)
                ? prev.filter(s => s !== symptom)
                : [...prev, symptom]
        )
    }

    const handleDateClick = (day: number) => {
        const newDate = new Date(currentYear, currentMonth, day)
        setSelectedDate(newDate)
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <motion.div
            className="min-h-screen px-6 pt-8 pb-32 bg-gradient-to-b from-rose-50/30 to-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* Header */}
            <header className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link to="/" className="w-10 h-10 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 shadow-sm flex items-center justify-center hover:bg-white/80 transition-all">
                        <ChevronLeft size={20} className="text-slate-700" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">经期跟踪</h1>
                        <p className="text-xs text-rose-400 font-medium">周期管理</p>
                    </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-200">
                    <Droplets size={22} fill="currentColor" className="opacity-90" />
                </div>
            </header>

            {/* Status Overview Card */}
            <motion.section
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div className="relative bg-gradient-to-br from-rose-500 to-pink-600 rounded-[32px] p-6 shadow-xl shadow-rose-200/50 overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-300/20 rounded-full blur-2xl" />

                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-xs font-bold text-rose-100 uppercase tracking-widest">
                                    {currentPeriod ? '当前状态' : '预测信息'}
                                </span>
                                <h2 className="text-3xl font-bold text-white mt-1">
                                    {currentPeriod ? (
                                        '经期中'
                                    ) : prediction ? (
                                        `${Math.max(0, Math.ceil((prediction.startDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))} 天后`
                                    ) : (
                                        '暂无数据'
                                    )}
                                </h2>
                                {prediction && !currentPeriod && (
                                    <p className="text-sm text-rose-100 font-medium mt-1">
                                        预计 {prediction.startDate.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}
                                    </p>
                                )}
                            </div>
                            {currentPeriod && (
                                <div className="px-3 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/30">
                                    进行中
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            {currentPeriod ? (
                                <button
                                    onClick={handleEndCurrentPeriod}
                                    className="flex-1 py-3.5 rounded-2xl font-bold text-sm bg-white text-rose-500 hover:bg-rose-50 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Check size={18} />
                                    结束经期
                                </button>
                            ) : (
                                <button
                                    onClick={() => setViewMode('new-period')}
                                    className="flex-1 py-3.5 rounded-2xl font-bold text-sm bg-white text-rose-500 hover:bg-rose-50 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Plus size={18} />
                                    记录经期
                                </button>
                            )}
                            <button
                                onClick={() => setViewMode(viewMode === 'history' ? 'calendar' : 'history')}
                                className="px-5 py-3.5 rounded-2xl font-bold text-sm bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 transition-all active:scale-95 flex items-center gap-2"
                            >
                                <Activity size={18} />
                                历史
                            </button>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Stats Row */}
            <motion.div
                className="grid grid-cols-3 gap-3 mb-6"
                variants={container}
                initial="hidden"
                animate="show"
            >
                <motion.div variants={item} className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-4 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">平均周期</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.averageCycleLength}</p>
                    <p className="text-xs text-slate-500">天</p>
                </motion.div>
                <motion.div variants={item} className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-4 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">经期长度</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.averagePeriodLength}</p>
                    <p className="text-xs text-slate-500">天</p>
                </motion.div>
                <motion.div variants={item} className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-4 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">记录数</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.totalRecords}</p>
                    <p className="text-xs text-slate-500">次</p>
                </motion.div>
            </motion.div>

            <AnimatePresence mode="wait">
                {viewMode === 'calendar' && (
                    <motion.section
                        key="calendar"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between mb-4 px-2">
                            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <CalendarIcon size={18} />
                                {selectedDate.toLocaleString('zh-CN', { month: 'long', year: 'numeric' })}
                            </h3>
                            <div className="flex gap-1">
                                <button
                                    onClick={() => handleMonthChange(-1)}
                                    className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-md border border-white/80 hover:bg-white transition-all flex items-center justify-center shadow-sm"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    onClick={() => handleMonthChange(1)}
                                    className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-md border border-white/80 hover:bg-white transition-all flex items-center justify-center shadow-sm"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-3xl p-5 shadow-sm">
                            <div className="grid grid-cols-7 gap-2 text-center mb-3">
                                {['日', '一', '二', '三', '四', '五', '六'].map(d => (
                                    <div key={d} className="text-xs text-slate-400 font-bold h-8 flex items-center justify-center">
                                        {d}
                                    </div>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-2">
                                {Array.from({ length: firstDay }).map((_, i) => (
                                    <div key={`empty-${i}`} />
                                ))}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const day = i + 1
                                    const isPeriod = isPeriodDay(day)
                                    const isPred = isPredictionDay(day)
                                    const isToday = day === today.getDate() &&
                                        currentMonth === today.getMonth() &&
                                        currentYear === today.getFullYear()
                                    const isSelected = day === selectedDate.getDate() &&
                                        currentMonth === selectedDate.getMonth() &&
                                        currentYear === selectedDate.getFullYear()

                                    return (
                                        <motion.button
                                            key={day}
                                            onClick={() => handleDateClick(day)}
                                            whileTap={{ scale: 0.9 }}
                                            className={cn(
                                                "h-11 rounded-2xl flex flex-col items-center justify-center relative text-sm font-semibold transition-all",
                                                isSelected && "ring-2 ring-rose-400 ring-offset-2",
                                                isToday && !isSelected && "ring-2 ring-slate-300",
                                                isPeriod
                                                    ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                                                    : isPred
                                                        ? "bg-rose-100 text-rose-500 border-2 border-dashed border-rose-300"
                                                        : "bg-white/40 text-slate-700 hover:bg-white hover:shadow-sm"
                                            )}
                                        >
                                            {day}
                                            {isPeriod && (
                                                <div className="absolute bottom-1.5 w-1 h-1 bg-white rounded-full" />
                                            )}
                                        </motion.button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex items-center justify-center gap-6 mt-4 text-xs">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-rose-500" />
                                <span className="text-slate-600">经期</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-rose-100 border-2 border-dashed border-rose-300" />
                                <span className="text-slate-600">预测</span>
                            </div>
                        </div>
                    </motion.section>
                )}

                {viewMode === 'new-period' && (
                    <motion.section
                        key="new-period"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="mb-8"
                    >
                        <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-3xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-slate-800">记录新经期</h3>
                                <button
                                    onClick={() => setViewMode('calendar')}
                                    className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Date Display */}
                            <div className="mb-6 p-4 bg-rose-50/50 rounded-2xl border border-rose-100">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">选择的日期</p>
                                <p className="text-lg font-bold text-slate-800">
                                    {selectedDate.toLocaleDateString('zh-CN', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        weekday: 'long'
                                    })}
                                </p>
                            </div>

                            {/* Flow Selection */}
                            <div className="mb-6">
                                <p className="text-sm font-bold text-slate-700 mb-3">流量</p>
                                <div className="grid grid-cols-3 gap-3">
                                    {(['light', 'medium', 'heavy'] as const).map((flow) => (
                                        <button
                                            key={flow}
                                            onClick={() => setSelectedFlow(flow)}
                                            className={cn(
                                                "py-3 rounded-2xl font-semibold text-sm transition-all",
                                                selectedFlow === flow
                                                    ? "bg-rose-500 text-white shadow-lg shadow-rose-200"
                                                    : "bg-white/60 text-slate-600 border border-slate-200 hover:border-rose-300"
                                            )}
                                        >
                                            {flow === 'light' ? '少' : flow === 'medium' ? '中' : '多'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Symptoms Selection */}
                            <div className="mb-6">
                                <p className="text-sm font-bold text-slate-700 mb-3">症状 (可选)</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {PERIOD_SYMPTOMS.map((symptom) => (
                                        <button
                                            key={symptom}
                                            onClick={() => toggleSymptom(symptom)}
                                            className={cn(
                                                "py-2.5 px-3 rounded-xl text-xs font-semibold transition-all",
                                                selectedSymptoms.includes(symptom)
                                                    ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                                                    : "bg-white/60 text-slate-600 border border-slate-200 hover:border-rose-300"
                                            )}
                                        >
                                            {symptom}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleStartPeriod}
                                className="w-full py-4 rounded-2xl font-bold text-sm bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-200 hover:shadow-2xl hover:shadow-rose-300 transition-all active:scale-95"
                            >
                                开始记录
                            </button>
                        </div>
                    </motion.section>
                )}

                {viewMode === 'history' && (
                    <motion.section
                        key="history"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between mb-4 px-2">
                            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <TrendingUp size={18} />
                                历史记录
                            </h3>
                        </div>

                        <div className="space-y-3">
                            {records.length === 0 ? (
                                <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-3xl p-8 text-center shadow-sm">
                                    <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-4">
                                        <Droplets size={28} className="text-rose-400" />
                                    </div>
                                    <p className="text-slate-500 font-medium">暂无记录</p>
                                    <p className="text-sm text-slate-400 mt-1">开始记录你的第一次经期</p>
                                </div>
                            ) : (
                                records.map((record, index) => {
                                    const start = new Date(record.startDate)
                                    const end = record.endDate ? new Date(record.endDate) : null
                                    const duration = end
                                        ? Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
                                        : '进行中'

                                    return (
                                        <motion.div
                                            key={record.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-5 shadow-sm"
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <p className="font-bold text-slate-800">
                                                        {start.toLocaleDateString('zh-CN', {
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })}
                                                    </p>
                                                    <p className="text-xs text-slate-500 mt-0.5">
                                                        {end ? (
                                                            `至 ${end.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}`
                                                        ) : (
                                                            '当前进行中'
                                                        )}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="text-right">
                                                        <p className="text-lg font-bold text-rose-500">
                                                            {typeof duration === 'number' ? `${duration}天` : duration}
                                                        </p>
                                                    </div>
                                                    {!record.endDate && (
                                                        <button
                                                            onClick={() => endPeriod(record.id)}
                                                            className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600 transition-colors shadow-md shadow-rose-200"
                                                        >
                                                            <Check size={16} />
                                                        </button>
                                                    )}
                                                    {record.endDate && (
                                                        <button
                                                            onClick={() => setDeletingRecordId(record.id)}
                                                            className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Flow & Symptoms */}
                                            <div className="flex flex-wrap gap-2">
                                                <span className={cn(
                                                    "px-2.5 py-1 rounded-lg text-xs font-semibold",
                                                    record.flow === 'light'
                                                        ? "bg-rose-100 text-rose-600"
                                                        : record.flow === 'medium'
                                                            ? "bg-rose-200 text-rose-700"
                                                            : "bg-rose-300 text-rose-800"
                                                )}>
                                                    流量: {record.flow === 'light' ? '少' : record.flow === 'medium' ? '中' : '多'}
                                                </span>
                                                {record.symptoms.map(symptom => (
                                                    <span
                                                        key={symptom}
                                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600"
                                                    >
                                                        {symptom}
                                                    </span>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )
                                })
                            )}
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>

            {/* Delete Record Confirmation Modal */}
            <ConfirmModal
                isOpen={!!deletingRecordId}
                onClose={() => setDeletingRecordId(null)}
                onConfirm={() => {
                    if (deletingRecordId) {
                        deletePeriod(deletingRecordId)
                        setDeletingRecordId(null)
                    }
                }}
                title="删除记录"
                message="确定要删除这条经期记录吗？删除后将无法恢复。"
                confirmText="确认删除"
                cancelText="取消"
                type="danger"
            />
        </motion.div>
    )
}
