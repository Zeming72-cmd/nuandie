import { useMemo } from 'react'
import { usePeriodStore } from '../../stores/usePeriodStore'
import { useMoodStore } from '../../stores/useMoodStore'
import type { QuickPrompt } from './types'

export function useQuickPrompts() {
    const periodStore = usePeriodStore()
    const moodStore = useMoodStore()

    // Derived States
    // 1. Check Period Setup
    const hasPeriodSetup = periodStore.records.length > 0

    // 2. Check Mood Today
    const todayMoods = moodStore.getTodayMoods()
    const hasMoodToday = todayMoods.length > 0

    // 3. Check Labs (Mock for now, defaulting to false to show "Input Labs" prompts)
    const hasLabs = false

    // 4. Check Symptoms (Check recent mood records for low intensity or negative tags)
    const recentMoods = moodStore.getRecentMoods(7)
    const hasSymptoms = recentMoods.some(r =>
        r.mood === 'tired' ||
        r.mood === 'anxious' ||
        r.tags.includes('失眠') ||
        r.tags.includes('压力大')
    )

    const prompts = useMemo(() => {
        const list: QuickPrompt[] = []

        // Priority 1: No Labs -> Education & Input
        if (!hasLabs) {
            list.push(
                { id: 'lab-input', label: '录入化验单', text: '我想录入化验单，请告诉我需要哪些指标？', priority: 100 },
                { id: 'lab-edu', label: 'TSH/FT3/FT4科普', text: 'TSH、FT3、FT4 分别代表什么意思？', priority: 90 }
            )
        } else {
            // Priority 2: Has Labs -> Interpretation
            list.push(
                { id: 'lab-interpret', label: '解读最新化验', text: '帮我解读最新化验：TSH/FT3/FT4/TPOAb', priority: 95 },
                { id: 'lab-trend', label: '分析趋势', text: '把我的 TSH 趋势用一句话总结', priority: 85 }
            )
        }

        // Priority 3: Symptoms -> Advice
        if (hasSymptoms) {
            list.push(
                { id: 'symptom-fatigue', label: '最近很累', text: '我最近疲劳/失眠比较多，可能和什么有关？', priority: 80 }
            )
        }

        // Priority 4: No Period -> Setup
        if (!hasPeriodSetup) {
            list.push(
                { id: 'period-rel', label: '经期与甲状腺', text: '经期和甲状腺有关系吗？我该记录什么？', priority: 75 }
            )
        }

        // Priority 5: No Mood -> Check-in
        if (!hasMoodToday) {
            list.push(
                { id: 'mood-check', label: '情绪调节', text: '我今天情绪有点波动，怎么缓解？', priority: 70 }
            )
        }

        // Always available (General)
        list.push(
            { id: 'med-tips', label: '优甲乐服用', text: '优甲乐怎么吃更稳？需要注意什么？', priority: 50 },
            { id: 'diet-plan', label: '本周食谱', text: '给我一个本周饮食与作息建议', priority: 40 }
        )

        // Sort by priority
        return list.sort((a, b) => b.priority - a.priority).slice(0, 8)

    }, [hasLabs, hasPeriodSetup, hasMoodToday, hasSymptoms])

    return prompts
}
