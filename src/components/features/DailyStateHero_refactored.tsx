// src/components/features/DailyStateHero_refactored.tsx
import { motion } from 'framer-motion'
import React from 'react'

/**
 * 核心升级：矢量动画背景
 * 解决问题：去除表情包(emoji)，使用更抽象、更有“呼吸感”的矢量动画，强化情绪氛围。
 * 策略：使用多个 SVG 圆形，通过 CSS 动画赋予它们不同周期和延迟的缩放与透明度变化，形成流动的、无序的、柔和的光斑效果。
 */
const BreathingBackground = () => (
    <div className="absolute inset-0 overflow-hidden rounded-[var(--radius-lg)]">
        {/* 抽象光斑 / 波纹 / 呼吸形状 */}
        <div
            className="breathing-spot"
            style={{
                width: 200,
                height: 200,
                top: '-50px',
                left: '-50px',
                background: 'radial-gradient(circle, var(--primary-light, #A892F7) 0%, rgba(255,255,255,0) 70%)',
                animationDuration: '8s', // 慢、轻、克制
            }}
        />
        <div
            className="breathing-spot"
            style={{
                width: 250,
                height: 250,
                bottom: '-80px',
                right: '-80px',
                background: 'radial-gradient(circle, var(--accent-light, #F7C5A8) 0%, rgba(255,255,255,0) 65%)',
                animationDuration: '10s', // 动画周期错开
                animationDelay: '-3s',
            }}
        />
    </div>
)

export function DailyStateHero() {
    return (
        <motion.div
            className="soft-glass-card soft-glass-card--strong relative p-6 rounded-[var(--radius-lg)] overflow-hidden"
            // 核心升级：交互反馈
            // 解决问题：元素缺少行为反馈。
            // 策略：在卡片上增加轻微的点击缩放效果，给予用户即时、灵敏的物理反馈。
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.15 }}
        >
            <BreathingBackground />

            <div className="relative z-10">
                <p className="text-xs font-medium text-[var(--text-muted)] tracking-wide uppercase mb-3">
                    暖蝶 · 今日状态
                </p>

                {/* 核心升级：主文案
                    解决问题：文案跟随数据变化，但有时缺少一种稳定的“陪伴感”。
                    策略：固定主文案，提供一种无论何时打开都存在的、安定的情绪支持。
                */}
                <h2 className="text-2xl font-bold text-[var(--text)] leading-relaxed">
                    新的一天，慢慢照顾自己
                </h2>
            </div>
        </motion.div>
    )
}
