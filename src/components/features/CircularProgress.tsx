// src/components/features/CircularProgress.tsx
import { motion } from 'framer-motion';
import React from 'react';

interface Props {
    progress: number; // 0-100
    size?: number;
    strokeWidth?: number;
    isCompleted: boolean;
    children: React.ReactNode;
}

export function CircularProgress({
    progress,
    size = 64,
    strokeWidth = 5,
    isCompleted,
    children
}: Props) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <motion.div
            className="relative flex items-center justify-center"
            style={{ width: size, height: size }}
            initial={false}
            animate={{
                // 核心升级：完成态的视觉变化
                // 策略：完成时，背景从透明变为柔和实心，提供清晰的状态区分。
                backgroundColor: isCompleted ? 'rgba(168, 146, 247, 0.15)' : 'rgba(168, 146, 247, 0.05)',
                scale: isCompleted ? 1.05 : 1,
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ borderRadius: '50%' }}
        >
            <svg width={size} height={size} className="absolute">
                {/* 背景轨道 */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className="stroke-current text-gray-200/50"
                    fill="none"
                />
                {/* 进度条 */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className="progress-ring-circle stroke-current text-[var(--primary)]"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                />
            </svg>

            {/* 内部图标 */}
            <motion.div
                initial={false}
                animate={{ scale: isCompleted ? 1.1 : 1, opacity: isCompleted ? 1 : 0.8 }}
                transition={{ duration: 0.4, delay: 0.3 }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}
