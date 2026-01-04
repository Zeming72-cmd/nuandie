import { motion } from 'framer-motion'

interface LabRecord {
    date: string
    value: number
}

interface LabLineChartProps {
    data: LabRecord[]
    min: number // Reference Range Min
    max: number // Reference Range Max
    unit: string
    color?: string
}

export function LabLineChart({ data, min, max, unit, color = "#10B981" }: LabLineChartProps) {
    if (!data || data.length === 0) return <div className="h-40 flex items-center justify-center text-gray-300 text-xs">暂无历史数据</div>

    // 1. Calculate Layout
    const width = 300
    const height = 120
    const padding = { top: 20, bottom: 20, left: 10, right: 10 }

    // Determine Y range (include data points + reference range)
    const allValues = [...data.map(d => d.value), min, max]
    const dataMin = Math.min(...allValues)
    const dataMax = Math.max(...allValues)
    // Add some buffer
    const yMin = dataMin * 0.9
    const yMax = dataMax * 1.1
    const yRange = yMax - yMin

    // Determine X range
    const xStep = (width - padding.left - padding.right) / (data.length - 1 || 1)

    // Helper: Map Value to Y coordinate
    const getY = (val: number) => {
        return height - padding.bottom - ((val - yMin) / yRange) * (height - padding.top - padding.bottom)
    }

    // Helper: Generate Path
    const points = data.map((d, i) => {
        const x = padding.left + i * xStep
        const y = getY(d.value)
        return `${x},${y}`
    }).join(' ')

    // Reference Band Y Coordinates
    const yRefMax = getY(max) // Top of normal box
    const yRefMin = getY(min) // Bottom of normal box
    const bandHeight = Math.abs(yRefMin - yRefMax)

    return (
        <div className="w-full overflow-hidden">
            <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
                {/* 1. Reference Range Band (Context) */}
                <rect
                    x={padding.left}
                    y={yRefMax}
                    width={width - padding.left - padding.right}
                    height={bandHeight}
                    fill="#F3F4F6"
                    rx="4"
                />
                <text x={padding.left} y={yRefMax - 4} fontSize="8" fill="#9CA3AF" className="font-mono">High ({max})</text>
                <text x={padding.left} y={yRefMin + 10} fontSize="8" fill="#9CA3AF" className="font-mono">Low ({min})</text>

                {/* 2. Grid Lines (Optional) */}
                <line x1={padding.left} y1={yRefMax} x2={width - padding.right} y2={yRefMax} stroke="#E5E7EB" strokeDasharray="3 3" />
                <line x1={padding.left} y1={yRefMin} x2={width - padding.right} y2={yRefMin} stroke="#E5E7EB" strokeDasharray="3 3" />

                {/* 3. The Trend Line */}
                <motion.polyline
                    points={points}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                {/* 4. Data Points */}
                {data.map((d, i) => {
                    const x = padding.left + i * xStep
                    const y = getY(d.value)
                    const isAbnormal = d.value > max || d.value < min
                    const pointColor = isAbnormal ? "#F43F5E" : color // Red if abnormal

                    return (
                        <g key={i}>
                            <motion.circle
                                cx={x}
                                cy={y}
                                r="4"
                                fill="white"
                                stroke={pointColor}
                                strokeWidth="2"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1 + i * 0.1 }}
                            />
                            {/* Value Label */}
                            <motion.text
                                x={x}
                                y={y - 8}
                                textAnchor="middle"
                                fontSize="10"
                                fontWeight="bold"
                                fill={pointColor}
                                initial={{ opacity: 0, y: 0 }}
                                animate={{ opacity: 1, y: -8 }}
                                transition={{ delay: 1.2 + i * 0.1 }}
                            >
                                {d.value}
                            </motion.text>
                            {/* Date Label (Only on X axis) */}
                            <text
                                x={x}
                                y={height}
                                textAnchor="middle"
                                fontSize="8"
                                fill="#9CA3AF"
                            >
                                {d.date.slice(5)} {/* MM-DD */}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}
