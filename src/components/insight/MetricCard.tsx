import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    label: string;
    value: string | number;
    subtext: string;
    icon: LucideIcon;
    color: string; // Tailwind text color class, e.g., 'text-blue-600'
    bgColor: string; // Tailwind bg color class, e.g., 'bg-blue-50'
    borderColor: string; // Tailwind border color class, e.g., 'border-blue-100'
    onClick?: () => void; // Optional click handler for navigation
}

export function MetricCard({ label, value, subtext, icon: Icon, color, bgColor, borderColor, onClick }: MetricCardProps) {
    return (
        <motion.div
            className={`rounded-[24px] p-5 border ${borderColor} ${bgColor} relative overflow-hidden backdrop-blur-sm bg-opacity-60 ${onClick ? 'cursor-pointer' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={onClick ? { scale: 0.98 } : undefined}
            onClick={onClick}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</span>
                <div className={`w-8 h-8 rounded-full bg-white/60 flex items-center justify-center shadow-sm`}>
                    <Icon size={16} className={color} />
                </div>
            </div>

            <div className="relative z-10">
                <p className={`text-2xl font-bold ${color} tracking-tight`}>{value}</p>
                <p className="text-[11px] text-gray-500 mt-1 font-medium">{subtext}</p>
            </div>
        </motion.div>
    );
}
