import { motion } from 'framer-motion';
import { Pill, Smile, Activity, Calendar } from 'lucide-react';
import { MetricCard } from './MetricCard';

interface SnapshotProps {
    mood?: string;
    symptoms?: string[];
    periodDay?: number;
    isPeriod?: boolean;
    medsTaken?: boolean;
    onCardClick?: (cardType: 'meds' | 'mood' | 'symptoms' | 'period') => void; // Navigation callback
}

const MOOD_MAP: Record<string, { label: string, color: string, score: string }> = {
    happy: { label: '开心', color: 'text-pink-500', score: '9/10' },
    stable: { label: '平静', color: 'text-blue-500', score: '8/10' },
    anxious: { label: '焦虑', color: 'text-orange-500', score: '5/10' },
    low: { label: '低落', color: 'text-gray-500', score: '3/10' },
    irritable: { label: '烦躁', color: 'text-red-500', score: '4/10' },
};

export function TodaySnapshot({ mood, symptoms, periodDay, isPeriod, medsTaken, onCardClick }: SnapshotProps) {
    const moodConfig = mood ? MOOD_MAP[mood] : { label: '未记录', color: 'text-gray-400', score: '-' };

    return (
        <motion.div
            className="mx-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
        >
            <h2 className="text-lg font-bold text-gray-900 mb-4">今日身体快照</h2>

            <div className="grid grid-cols-2 gap-3">
                <MetricCard
                    label="用药"
                    value={medsTaken ? '已服药' : '未记录'}
                    subtext={medsTaken ? '按时完成' : '暂无数据'}
                    icon={Pill}
                    color="text-blue-600"
                    bgColor="bg-blue-50/50"
                    borderColor="border-blue-100/50"
                    onClick={() => onCardClick?.('meds')}
                />

                <MetricCard
                    label="心情"
                    value={moodConfig.score}
                    subtext={moodConfig.label}
                    icon={Smile}
                    color={moodConfig.color.replace('text-', 'text-')} // Keep usage simple
                    bgColor="bg-pink-50/50"
                    borderColor="border-pink-100/50"
                    onClick={() => onCardClick?.('mood')}
                />

                <MetricCard
                    label="症状"
                    value={symptoms && symptoms.length > 0 ? `${symptoms.length} 项` : '无'}
                    subtext={symptoms && symptoms.length > 0 ? '有不适记录' : '状态良好'}
                    icon={Activity}
                    color="text-green-600"
                    bgColor="bg-green-50/50"
                    borderColor="border-green-100/50"
                    onClick={() => onCardClick?.('symptoms')}
                />

                <MetricCard
                    label="经期"
                    value={isPeriod ? `Day ${periodDay || '?'}` : (periodDay ? `Day ${periodDay}` : '-')}
                    subtext={isPeriod ? '经期中' : '安全期'}
                    icon={Calendar}
                    color="text-purple-600"
                    bgColor="bg-purple-50/50"
                    borderColor="border-purple-100/50"
                    onClick={() => onCardClick?.('period')}
                />
            </div>
        </motion.div>
    );
}
