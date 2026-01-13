import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, CheckCircle, Calendar, ChevronRight, Minus } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useBodyStore } from '../../stores/useBodyStore';
import { useMedStore } from '../../stores/useMedStore';
import { useAppStore } from '../../stores/useAppStore';

export function InsightCards() {
    // Sync with global store for review date
    const { nextDoctorVisit, setNextDoctorVisit } = useAppStore();
    const [isEditingDate, setIsEditingDate] = useState(false);
    const [tempDate, setTempDate] = useState('');

    const { labHistory } = useBodyStore();
    const { medications } = useMedStore();

    // Format display date
    const displayDate = nextDoctorVisit && nextDoctorVisit !== ''
        ? new Date(nextDoctorVisit).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
        : '待设置';

    // Calculate dynamic insights from lab history
    const insights = useMemo(() => {
        const result = [];

        // 1. Find improvement or concern areas from lab data
        if (labHistory.length >= 2) {
            const sorted = [...labHistory].sort((a, b) =>
                new Date(a.date).getTime() - new Date(b.date).getTime()
            );
            const latest = sorted[sorted.length - 1];
            const previous = sorted[sorted.length - 2];

            // Check TSH improvement
            if (latest.values?.tsh && previous.values?.tsh) {
                const change = ((latest.values.tsh - previous.values.tsh) / previous.values.tsh * 100).toFixed(1);
                const isImproving = latest.values.tsh < previous.values.tsh && latest.values.tsh > 0.5;
                result.push({
                    id: 1,
                    title: isImproving ? '改善明显' : '需关注',
                    value: 'TSH',
                    trend: `${isImproving ? '↓' : '↑'} ${Math.abs(parseFloat(change))}%`,
                    color: isImproving ? 'pink' : 'yellow',
                    icon: isImproving ? TrendingUp : AlertTriangle
                });
            }

            // Check FT4
            if (latest.values?.ft4 && previous.values?.ft4) {
                const change = ((latest.values.ft4 - previous.values.ft4) / previous.values.ft4 * 100).toFixed(1);
                const isImproving = latest.values.ft4 > previous.values.ft4;
                result.push({
                    id: 2,
                    title: isImproving ? '改善中' : '需关注',
                    value: 'FT4',
                    trend: `${isImproving ? '↑' : '↓'} ${Math.abs(parseFloat(change))}%`,
                    color: isImproving ? 'pink' : 'yellow',
                    icon: isImproving ? TrendingUp : AlertTriangle
                });
            }
        } else {
            // No data - show placeholder
            result.push({
                id: 1,
                title: '暂无数据',
                value: '化验',
                trend: '-',
                color: 'blue',
                icon: Minus
            });
        }

        // 3. Medication adherence
        const hasMeds = medications && medications.length > 0;
        result.push({
            id: 3,
            title: hasMeds ? '用药中' : '未设置',
            value: '用药',
            trend: hasMeds ? `${medications.length}种` : '-',
            color: hasMeds ? 'green' : 'blue',
            icon: hasMeds ? CheckCircle : Minus
        });

        // 4. Next review
        result.push({
            id: 4,
            title: '建议复查',
            value: displayDate,
            trend: '点击设置',
            color: 'blue',
            icon: Calendar,
            isEditable: true,
            onEdit: () => {
                setTempDate(nextDoctorVisit || '');
                setIsEditingDate(true);
            }
        });

        return result;
    }, [labHistory, medications, displayDate, nextDoctorVisit]);

    return (
        <motion.div
            className="mx-4 mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
        >
            <h2 className="text-lg font-bold text-gray-900 mb-4">数据洞察</h2>
            <div className="grid grid-cols-2 gap-3">
                {insights.map((item) => (
                    <Card key={item.id} {...item} />
                ))}
            </div>

            {/* Simple Date Input Modal/Popover for demonstration */}
            {isEditingDate && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-xl"
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-4">设置下次复查时间</h3>
                        <input
                            type="date"
                            value={tempDate}
                            className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-pink-500 mb-4 text-sm"
                            onChange={(e) => setTempDate(e.target.value)}
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsEditingDate(false)}
                                className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                取消
                            </button>
                            <button
                                onClick={() => {
                                    if (tempDate) {
                                        setNextDoctorVisit(tempDate);
                                    }
                                    setIsEditingDate(false);
                                }}
                                className="flex-1 bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors"
                            >
                                确认
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    )
}

function Card({ title, value, trend, color, icon: Icon, isEditable, onEdit }: any) {
    const styles: any = {
        pink: 'bg-pink-50 border-pink-100 text-pink-600',
        yellow: 'bg-amber-50 border-amber-100 text-amber-600',
        green: 'bg-emerald-50 border-emerald-100 text-emerald-600',
        blue: 'bg-blue-50 border-blue-100 text-blue-600',
    }

    return (
        <motion.div
            className={`rounded-[20px] p-4 border ${styles[color] || styles.blue} relative overflow-hidden`}
            whileHover={{ y: -2 }}
            onClick={isEditable ? onEdit : undefined}
        >
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-3">
                    <div className="text-xl"><Icon size={24} strokeWidth={1.5} /></div>
                    {isEditable && <ChevronRight size={16} className="opacity-40" />}
                </div>
                <div className="text-[10px] font-bold opacity-60 uppercase tracking-wide text-gray-500 mb-1">{title}</div>
                <div className="text-lg font-bold text-gray-900">{value}</div>
                <div className="text-xs font-bold mt-1 opacity-90">{trend}</div>
            </div>
        </motion.div>
    )
}
