import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export function AnemiaTrendChart({ data }: { data: any[] }) {
    return (
        <motion.div
            className="mx-4 mb-6 bg-white/80 backdrop-blur-md rounded-[24px] p-6 border border-white/40 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">贫血相关指标</h2>
                    <p className="text-xs text-gray-400 mt-1">铁蛋白、血红蛋白、B12 趋势</p>
                </div>
                <div className="flex bg-gray-100/50 rounded-full p-1">
                    <button className="text-[10px] px-3 py-1 rounded-full bg-white text-red-600 shadow-sm font-bold">3个月</button>
                    <button className="text-[10px] px-3 py-1 rounded-full text-gray-400 font-medium">6个月</button>
                </div>
            </div>

            <div className="h-[280px] w-full">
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
                            yAxisId="left"
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                            domain={[100, 160]}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                            domain={[0, 450]}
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
                            yAxisId="left"
                            type="monotone"
                            dataKey="hemoglobin"
                            stroke="#EF4444"
                            strokeWidth={3}
                            dot={{ fill: 'white', stroke: '#EF4444', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            name="血红蛋白 (g/L)"
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="ferritin"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            dot={{ fill: 'white', stroke: '#F59E0B', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            name="铁蛋白 (ng/mL)"
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="b12"
                            stroke="#10B981"
                            strokeWidth={3}
                            strokeDasharray="5 5"
                            dot={{ fill: 'white', stroke: '#10B981', strokeWidth: 2, r: 3 }}
                            activeDot={{ r: 5, strokeWidth: 0 }}
                            name="B12 (pmol/L)"
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '11px' }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Ranges Footer */}
            <div className="mt-6 grid gap-2">
                <div className="flex items-center justify-between text-xs p-3 bg-red-50/50 border border-red-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">血红蛋白 参考值</span>
                    <span className="font-bold text-red-600">115 - 150 g/L</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 bg-amber-50/50 border border-amber-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">铁蛋白 参考值</span>
                    <span className="font-bold text-amber-600">10 - 150 ng/mL</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 bg-emerald-50/50 border border-emerald-100/50 rounded-[12px]">
                    <span className="text-gray-500 font-medium">维生素 B12 参考值</span>
                    <span className="font-bold text-emerald-600">138 - 652 pmol/L</span>
                </div>
            </div>
        </motion.div>
    );
}
