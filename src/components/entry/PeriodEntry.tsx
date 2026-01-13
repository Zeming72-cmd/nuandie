import { useState, useEffect } from 'react'
import { DataEntryLayout } from './DataEntryLayout'
import { usePeriodStore } from '../../stores/usePeriodStore'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils' // Assuming this exists or I'll use inline
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Droplets } from 'lucide-react'

// Helper: Get days in month
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

export function PeriodEntry() {
    const navigate = useNavigate()
    const { records, startPeriod, endPeriod, deletePeriod } = usePeriodStore()
    const { addLog } = useBodyStore() // To update Body Insight Engine

    // Calendar State
    const [viewDate, setViewDate] = useState(new Date())
    const [markedDates, setMarkedDates] = useState<Set<string>>(new Set())

    // Initialize markedDates from store on mount or month change
    useEffect(() => {
        const newMarked = new Set<string>()
        const currentYear = viewDate.getFullYear()
        const currentMonth = viewDate.getMonth()

        // Very simple/naive check: iterate all records and mark days that fall in this month
        // For production, optimization needed
        records.forEach(record => {
            let curr = new Date(record.startDate)
            // If no end date, assume till today? Or just today? 
            // MeetYou usually assumes it's continuing. Let's cap at today for display or +5 days default
            let end = record.endDate ? new Date(record.endDate) : new Date()
            // If ongoing, maybe show till "today"

            // Loop through dates in record
            while (curr <= end) {
                if (curr.getMonth() === currentMonth && curr.getFullYear() === currentYear) {
                    newMarked.add(curr.toISOString().split('T')[0])
                }
                curr.setDate(curr.getDate() + 1)
            }
        })
        setMarkedDates(newMarked)
    }, [viewDate, records]) // Dependency on records ensures updates if store changes

    const toggleDate = (day: number) => {
        const dateStr = new Date(viewDate.getFullYear(), viewDate.getMonth(), day).toISOString().split('T')[0]
        const newSet = new Set(markedDates)
        if (newSet.has(dateStr)) {
            newSet.delete(dateStr)
        } else {
            newSet.add(dateStr)
        }
        setMarkedDates(newSet)
    }

    const handleSave = () => {
        // Convert marked dates to sorted array
        const sortedDates = Array.from(markedDates).sort()

        if (sortedDates.length === 0) {
            // No dates marked - nothing to save
            navigate('/summary')
            return
        }

        // Find contiguous date ranges from marked dates
        const findDateRanges = (dates: string[]) => {
            if (dates.length === 0) return []
            const ranges: { start: string; end: string }[] = []
            let rangeStart = dates[0]
            let prevDate = dates[0]

            for (let i = 1; i <= dates.length; i++) {
                const currDate = dates[i]
                if (currDate) {
                    const prev = new Date(prevDate)
                    const curr = new Date(currDate)
                    const diffDays = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)

                    if (diffDays > 1) {
                        // Gap found, close current range and start new one
                        ranges.push({ start: rangeStart, end: prevDate })
                        rangeStart = currDate
                    }
                } else {
                    // End of array, close final range
                    ranges.push({ start: rangeStart, end: prevDate })
                }
                prevDate = currDate || prevDate
            }
            return ranges
        }

        const ranges = findDateRanges(sortedDates)
        const store = usePeriodStore.getState()

        // Process each range - either update existing record or create new one
        ranges.forEach(range => {
            // Check if there's an existing period that overlaps with this range
            const existingPeriod = store.records.find(r => {
                const rStart = new Date(r.startDate)
                const rEnd = r.endDate ? new Date(r.endDate) : new Date(r.startDate)
                const rangeStartD = new Date(range.start)
                const rangeEndD = new Date(range.end)

                // Check for overlap or adjacency
                return (rStart <= rangeEndD && rEnd >= rangeStartD) ||
                    r.startDate === range.start
            })

            if (existingPeriod) {
                // Update existing record with new dates
                store.updatePeriod(existingPeriod.id, {
                    startDate: range.start,
                    endDate: range.end
                })
            } else {
                // Create new record
                startPeriod('medium', [], range.start)
                // Get the newly created period and set its end date
                setTimeout(() => {
                    const newPeriod = usePeriodStore.getState().records.find(r => r.startDate === range.start)
                    if (newPeriod && range.start !== range.end) {
                        endPeriod(newPeriod.id, range.end)
                    }
                }, 100)
            }
        })

        // Also log to body store for today if applicable
        const todayStr = new Date().toISOString().split('T')[0]
        if (markedDates.has(todayStr)) {
            addLog({ periodDay: 1 })
        }

        navigate('/summary')
    }

    const changeMonth = (offset: number) => {
        const d = new Date(viewDate)
        d.setMonth(d.getMonth() + offset)
        setViewDate(d)
    }

    // Render Vars
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const daysInMonth = getDaysInMonth(year, month)
    const firstDay = getFirstDayOfMonth(year, month)

    return (
        <DataEntryLayout
            title="经期日历"
            subtitle="点选日期标记经期，不需要手动计算"
            onSave={handleSave}
            saveLabel="确认周期"
        >
            <div className="w-full max-w-sm">
                {/* Month Nav */}
                <div className="flex items-center justify-between mb-6 px-2">
                    <button onClick={() => changeMonth(-1)} className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:bg-black/10 text-[var(--text-secondary)]">
                        <ChevronLeft size={24} />
                    </button>
                    <div className="text-lg font-bold font-serif text-[var(--text-primary)]">
                        {viewDate.toLocaleString('zh-CN', { year: 'numeric', month: 'long' })}
                    </div>
                    <button onClick={() => changeMonth(1)} className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:bg-black/10 text-[var(--text-secondary)]">
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Calendar Grid */}
                <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-4 shadow-sm border border-white/50">
                    {/* Week Header */}
                    <div className="grid grid-cols-7 mb-4">
                        {['日', '一', '二', '三', '四', '五', '六'].map(d => (
                            <div key={d} className="text-center text-xs font-bold text-[var(--text-tertiary)] py-2">
                                {d}
                            </div>
                        ))}
                    </div>

                    {/* Days */}
                    <div className="grid grid-cols-7 gap-y-1 gap-x-0">
                        {Array.from({ length: firstDay }).map((_, i) => (
                            <div key={`empty-${i}`} className="min-h-[44px]" />
                        ))}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1
                            const dateStr = new Date(year, month, day).toISOString().split('T')[0]
                            const isMarked = markedDates.has(dateStr)
                            const isToday = dateStr === new Date().toISOString().split('T')[0]

                            return (
                                <motion.button
                                    key={day}
                                    whileTap={{ scale: 0.85 }}
                                    onClick={() => toggleDate(day)}
                                    className="relative flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full text-sm font-medium transition-colors active:bg-gray-100"
                                >
                                    {/* Selection Cycle */}
                                    <motion.div
                                        className={cn(
                                            "absolute inset-1.5 rounded-full transition-all duration-300",
                                            isMarked ? "bg-[#FB7185] shadow-lg shadow-rose-200" : "bg-transparent",
                                            isToday && !isMarked && "border-2 border-[var(--primary)]"
                                        )}
                                        layoutId={isMarked ? `marked-${day}` : undefined}
                                    />

                                    {/* Water Drop Icon for marked days */}
                                    {isMarked && (
                                        <Droplets size={14} className="absolute text-white/90 z-10" strokeWidth={3} />
                                    )}

                                    {/* Number */}
                                    <span className={cn(
                                        "relative z-10 transition-colors text-base",
                                        isMarked ? "text-transparent" : (isToday ? "text-[var(--primary)] font-bold" : "text-[var(--text-primary)]")
                                    )}>
                                        {day}
                                    </span>
                                </motion.button>
                            )
                        })}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-6">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FB7185] shadow-sm" />
                        <span className="text-xs text-[var(--text-secondary)]">经期</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full border border-[var(--primary)]" />
                        <span className="text-xs text-[var(--text-secondary)]">今天</span>
                    </div>
                </div>
            </div>
        </DataEntryLayout>
    )
}
