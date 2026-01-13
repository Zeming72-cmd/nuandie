import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export function ThyroidTrendChart({ data }: { data: any[] }) {
    return (
        <motion.div
            className="mx-4 mb-6 bg-white/80 backdrop-blur-md rounded-[24px] p-6 border border-white/40 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">甲状腺功能指标</h2>
                <div className="flex bg-gray-100/50 rounded-full p-1">
                    <button className="text-[10px] px-3 py-1 rounded-full bg-white text-blue-600 shadow-sm font-bold">3个月</button>
                    <button className="text-[10px] px-3 py-1 rounded-full text-gray-400 font-medium">6个月</button>
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                        <XAxis
                            dataKey="date"
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                padding: '12px'
                            }}
                            labelStyle={{ color: '#6B7280', fontSize: '10px', marginBottom: '8px' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="TSH"
                            stroke="#3B82F6"
                            strokeWidth={3}
                            dot={{ fill: '#white', stroke: '#3B82F6', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            name="TSH"
                        />
                        <Line
                            type="monotone"
                            dataKey="FT3"
                            stroke="#8B5CF6"
                            strokeWidth={3}
                            dot={{ fill: '#white', stroke: '#8B5CF6', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            name="FT3"
                        />
                        <Line
                            type="monotone"
                            dataKey="FT4"
                            stroke="#EC4899"
                            strokeWidth={3}
                            dot={{ fill: '#white', stroke: '#EC4899', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            name="FT4"
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Ranges Footer - Updated with authoritative ranges */}
            <div className="mt-6 grid gap-2">
                <div className="flex items-center justify-between text-xs p-3 bg-blue-50/50 border border-blue-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">TSH 参考值</span>
                    <span className="font-bold text-blue-600">0.35 - 4.94 mIU/L</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 bg-purple-50/50 border border-purple-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">FT3 参考值</span>
                    <span className="font-bold text-purple-600">3.1 - 6.8 pmol/L</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 bg-pink-50/50 border border-pink-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">FT4 参考值</span>
                    <span className="font-bold text-pink-600">9.01 - 19.05 pmol/L</span>
                </div>
            </div>
        </motion.div>
    );
}
