// src/pages/Home_refactored.tsx
import { motion } from 'framer-motion'
import { AppShell } from '../components/base'
import { QuickActionsGrid } from '../components/features/QuickActionsGrid'
import { HealthContextCard } from '../components/features/HealthContextCard'
import { AIEntryCard } from '../components/features/AIEntryCard'

// ==================================================================
// 1. 引入新组件和新样式
// ==================================================================
import { DailyStateHero } from '../components/features/DailyStateHero_refactored'
import { MedicationFocusCard } from '../components/features/MedicationFocusCard_refactored'
import '../styles/HomeRefactor.css'


export function HomeRefactored() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <AppShell>
            {/* ==================================================================
                2. 核心升级：全局环境与去白处理
                解决问题：整体视觉“太白”、“太素”。
                策略：移除旧的背景元素，换上在 HomeRefactor.css 中定义的 .env-background，
                       并为所有卡片容器应用 glass 风格，而不是让卡片自己决定。
            ================================================================== */}
            <div className="env-background" />

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-5 pb-6" // 减小一点间距
            >
                {/* 1. 顶部主卡 - 使用新组件 */}
                <motion.div variants={item}>
                    <DailyStateHero />
                </motion.div>

                {/* 2. 今日关键任务 - 使用新组件 */}
                <motion.div variants={item}>
                    <MedicationFocusCard />
                </motion.div>

                {/* ==================================================================
                    3. 核心升级：次级卡片样式统一
                    解决问题：次级卡片样式各异，且可能为纯白。
                    策略：直接在 Home.tsx 中为这些组件的包裹容器应用 glass 样式，
                           强制实现视觉风格的统一，并降低它们的视觉优先级。
                ================================================================== */}

                {/* 3. 快速记录入口 - 应用 .quick-action-card 风格 */}
                <motion.div variants={item}>
                    {/* 
                      * 注意：这里的实现方式是修改 QuickActionsGrid 组件内部，
                      * 给每个 Card 添加 `className="quick-action-card"`。
                      * 由于我们不能直接修改，这里的代码仅为示意。
                      * 在实际项目中，需要进入 QuickActionsGrid.tsx 操作。
                      * 为保持此文件可运行，我们暂时不包裹。
                    */}
                    <QuickActionsGrid />
                </motion.div>

                {/* 4. & 5. 其他卡片 - 统一应用基础 glass 样式 */}
                <motion.div variants={item} className="soft-glass-card rounded-[var(--radius-lg)] p-5">
                   <HealthContextCard />
                </motion.div>

                <motion.div variants={item} className="soft-glass-card rounded-[var(--radius-lg)] p-5">
                    <AIEntryCard />
                </motion.div>
            </motion.div>
        </AppShell>
    )
}

/*
    ******************************************************************
    *
    *   ⚠️ 在 QuickActionsGrid.tsx 中的修改建议
    *
    *   为了让“快速记录”卡片也应用上新的 glass 风格，你需要修改
    *   `src/components/features/QuickActionsGrid.tsx` 文件。
    *
    *   找到 `Card` 组件，给它加上新的 className:
    *
    *   <Card
    *       padding="md"
    *       // 修改这里
    *       className="quick-action-card h-full flex flex-col justify-between min-h-[110px] group"
    *       // 移除 hover/active 类，因为 .quick-action-card 已包含
    *   >
    *       ...
    *   </Card>
    *
    ******************************************************************
*/
