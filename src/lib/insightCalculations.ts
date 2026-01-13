/**
 * Insight Calculation Utilities
 * Central place for all health insight calculations
 */

import type { LabRecord, DailyLog } from '../stores/useBodyStore'
import type { PeriodRecord } from '../stores/usePeriodStore'
import type { MoodRecord } from '../stores/useMoodStore'

// ==========================================
// 1. Multi-Dimension Analysis (Labs vs Mood)
// ==========================================

interface MultiDimensionDataPoint {
    date: string
    TSH: number
    mood: number // 1-10 scale
}

/**
 * Calculate correlation between lab values and mood on matching dates
 * @param labHistory - Lab records with dates
 * @param logs - Daily logs with mood data
 * @returns Array of data points for the chart
 */
export function calculateMultiDimensionData(
    labHistory: LabRecord[],
    logs: Record<string, DailyLog>
): MultiDimensionDataPoint[] {
    if (!labHistory || labHistory.length === 0) return []

    const result: MultiDimensionDataPoint[] = []

    // For each lab record, find if there's a mood log on the same date
    for (const lab of labHistory) {
        const labDate = lab.date
        const logForDate = logs[labDate]

        // Map mood to numeric value
        let moodValue = 5 // Default neutral
        if (logForDate?.mood) {
            const moodMap: Record<string, number> = {
                'happy': 8,
                'stable': 6,
                'anxious': 4,
                'low': 3,
                'irritable': 2,
            }
            moodValue = moodMap[logForDate.mood] || 5
        }

        if (lab.values?.tsh) {
            result.push({
                date: labDate.slice(5), // MM-DD format
                TSH: lab.values.tsh,
                mood: moodValue,
            })
        }
    }

    return result.sort((a, b) => a.date.localeCompare(b.date))
}

// ==========================================
// 2. Cycle Impact Analysis (Labs vs Cycle Day)
// ==========================================

interface CycleDataPoint {
    cycleDay: number
    TSH: number
}

/**
 * Calculate TSH values at different cycle days
 * @param labHistory - Lab records with dates
 * @param periodRecords - Period records to determine cycle day
 * @param cycleLength - Average cycle length
 * @returns Array of data points for the chart
 */
export function calculateCycleImpactData(
    labHistory: LabRecord[],
    periodRecords: PeriodRecord[],
    cycleLength: number = 28
): CycleDataPoint[] {
    if (!labHistory || labHistory.length === 0 || periodRecords.length === 0) return []

    const result: CycleDataPoint[] = []

    // Helper to get cycle day for a date
    const getCycleDayForDate = (targetDate: string): number | null => {
        const sortedRecords = [...periodRecords]
            .filter(r => r.startDate <= targetDate)
            .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())

        if (sortedRecords.length === 0) return null

        const lastPeriod = sortedRecords[0]
        const daysSinceStart = Math.floor(
            (new Date(targetDate).getTime() - new Date(lastPeriod.startDate).getTime()) / (1000 * 60 * 60 * 24)
        )

        return (daysSinceStart % cycleLength) + 1
    }

    for (const lab of labHistory) {
        const cycleDay = getCycleDayForDate(lab.date)
        if (cycleDay && lab.values?.tsh) {
            result.push({
                cycleDay,
                TSH: lab.values.tsh,
            })
        }
    }

    // Sort by cycle day
    return result.sort((a, b) => a.cycleDay - b.cycleDay)
}

// ==========================================
// 3. Mental Score Calculation
// ==========================================

/**
 * Calculate mental health score based on recent mood records
 * @param moodRecords - Recent mood records (e.g., last 7 days)
 * @returns Score from 0-100
 */
export function calculateMentalScore(moodRecords: MoodRecord[]): number {
    if (!moodRecords || moodRecords.length === 0) return 0; // Default to 0 instead of 70

    // Map moods to scores
    const moodScores: Record<string, number> = {
        'happy': 90,
        'calm': 80,
        'tired': 50,
        'anxious': 40,
        'sad': 35,
        'angry': 30,
    }

    // Calculate weighted average (recent moods weighted more)
    let totalScore = 0
    let totalWeight = 0

    moodRecords.slice(0, 14).forEach((record, index) => {
        const weight = Math.max(1, 14 - index) // More recent = higher weight
        const score = moodScores[record.mood] || 60
        totalScore += score * weight
        totalWeight += weight
    })

    return totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0
}

// ==========================================
// 4. Health Trend Calculation
// ==========================================

export type TrendDirection = 'up' | 'stable' | 'down'

/**
 * Calculate health score trend by comparing current with previous period
 * @param labHistory - Lab records sorted by date
 * @returns Trend direction
 */
export function calculateHealthTrend(labHistory: LabRecord[]): TrendDirection {
    if (!labHistory || labHistory.length < 2) return 'stable'

    // Sort by date
    const sorted = [...labHistory].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    )

    // Compare last two records
    const latest = sorted[sorted.length - 1]
    const previous = sorted[sorted.length - 2]

    // Simple comparison based on TSH (lower is often better for hypothyroid)
    const latestTSH = latest.values?.tsh || 0
    const previousTSH = previous.values?.tsh || 0

    if (latestTSH < previousTSH && latestTSH > 0.5) {
        return 'up' // Improving
    } else if (latestTSH > previousTSH * 1.1) {
        return 'down' // Worsening
    }
    return 'stable'
}

// ==========================================
// 5. Symptom Aggregation
// ==========================================

interface SymptomStat {
    name: string
    count: number
    trend: 'up' | 'down' | 'same'
}

/**
 * Aggregate symptoms from logs
 * @param logs - Daily logs object
 * @param days - Number of days to look back
 * @returns Array of symptom statistics
 */
export function aggregateSymptoms(
    logs: Record<string, DailyLog>,
    days: number = 30
): SymptomStat[] {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)
    const cutoffStr = cutoffDate.toISOString().split('T')[0]

    const halfPeriodDate = new Date()
    halfPeriodDate.setDate(halfPeriodDate.getDate() - Math.floor(days / 2))
    const halfPeriodStr = halfPeriodDate.toISOString().split('T')[0]

    const symptomCounts: Record<string, { recent: number; older: number }> = {}

    Object.entries(logs).forEach(([date, log]) => {
        if (date < cutoffStr) return

        log.symptoms?.forEach(symptom => {
            if (!symptomCounts[symptom]) {
                symptomCounts[symptom] = { recent: 0, older: 0 }
            }
            if (date >= halfPeriodStr) {
                symptomCounts[symptom].recent++
            } else {
                symptomCounts[symptom].older++
            }
        })
    })

    return Object.entries(symptomCounts)
        .map(([name, counts]) => ({
            name,
            count: counts.recent + counts.older,
            trend: counts.recent > counts.older ? 'up' as const
                : counts.recent < counts.older ? 'down' as const
                    : 'same' as const,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5) // Top 5 symptoms
}

// ==========================================
// 6. Mood Trend Data for Chart
// ==========================================

interface MoodTrendPoint {
    day: string
    value: number
    emoji: string
}

/**
 * Generate mood trend data for last 7 days
 * @param moodRecords - All mood records
 * @returns Array of data points for chart
 */
export function generateMoodTrendData(moodRecords: MoodRecord[]): MoodTrendPoint[] {
    const days = ['日', '一', '二', '三', '四', '五', '六']
    const result: MoodTrendPoint[] = []

    // Generate last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        const dateStr = date.toISOString().split('T')[0]
        const dayOfWeek = days[date.getDay()]

        // Find mood record for this date
        const record = moodRecords.find(r => r.timestamp.startsWith(dateStr))

        const moodValueMap: Record<string, number> = {
            'happy': 5,
            'calm': 4,
            'tired': 3,
            'anxious': 2,
            'sad': 1,
            'angry': 1,
        }

        result.push({
            day: dayOfWeek,
            value: record ? (moodValueMap[record.mood] || 3) : 0,
            emoji: record?.emoji || '',
        })
    }

    return result
}
