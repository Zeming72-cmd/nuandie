import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export function CyclePeriodAnalysis({ data }: { data: any[] }) {
    return (
        <motion.div
            className="mx-4 mb-6 bg-white rounded-[24px] p-6 border border-gray-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
        >
            <h2 className="text-lg font-bold text-gray-900 mb-1">经期周期影响</h2>
            <p className="text-xs text-gray-400 mb-6 font-medium">经期天数 vs TSH波动</p>

            <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 0, bottom: 5, left: -20 }}>
                        <defs>
                            <linearGradient id="colorTSH" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                        <XAxis dataKey="cycleDay" stroke="#9CA3AF" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} dy={5} />
                        <YAxis stroke="#9CA3AF" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="TSH"
                            stroke="#EF4444"
                            fillOpacity={1}
                            fill="url(#colorTSH)"
                            strokeWidth={2}
                            name="TSH"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-red-50/50 p-3 rounded-xl border border-red-100">
                    <div className="text-[10px] text-gray-500 mb-1 uppercase tracking-wider">经期平均</div>
                    <div className="text-xl font-bold text-red-600">2.8</div>
                </div>
                <div className="bg-green-50/50 p-3 rounded-xl border border-green-100">
                    <div className="text-[10px] text-gray-500 mb-1 uppercase tracking-wider">排卵期平均</div>
                    <div className="text-xl font-bold text-green-600">1.9</div>
                </div>
            </div>
        </motion.div>
    );
}
