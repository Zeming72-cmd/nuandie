import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export function MultiDimensionAnalysis({ data }: { data: any[] }) {
    return (
        <motion.div
            className="mx-4 mb-6 bg-white rounded-[24px] p-6 border border-gray-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
        >
            <h2 className="text-lg font-bold text-gray-900 mb-1">多维关联分析</h2>
            <p className="text-xs text-gray-400 mb-6 font-medium">化验值 vs 心情波动</p>

            <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 5, right: 0, bottom: 5, left: -20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                        <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} dy={5} />
                        <YAxis
                            yAxisId="left"
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            label={{ value: 'TSH', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#9CA3AF' }}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            domain={[0, 10]}
                            label={{ value: '心情', angle: 90, position: 'insideRight', fontSize: 10, fill: '#9CA3AF' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            }}
                        />
                        <Bar yAxisId="left" dataKey="TSH" fill="#3B82F6" barSize={12} radius={[4, 4, 0, 0]} fillOpacity={0.8} name="TSH" />
                        <Line yAxisId="right" type="monotone" dataKey="mood" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} name="心情" />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
