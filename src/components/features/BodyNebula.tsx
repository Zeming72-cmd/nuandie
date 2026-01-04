import { motion } from 'framer-motion'
import { useBodyStore } from '../../stores/useBodyStore'
import { useMemo } from 'react'

// Position logic for 6 nodes in a circle
const RADIUS = 80
const CENTER = 150
const NODES = [
    { key: 'metabolism', angle: 270 }, // Top
    { key: 'energy', angle: 330 },
    { key: 'nerves', angle: 30 },
    { key: 'oxygen', angle: 90 }, // Bottom
    { key: 'immune', angle: 150 },
    { key: 'base_power', angle: 210 },
]

export function BodyNebula() {
    const { dimensions } = useBodyStore()

    // Memoize the node visuals based on status
    const nodeVisuals = useMemo(() => {
        return NODES.map(node => {
            // Convert polar to cartesian
            const rad = (node.angle * Math.PI) / 180
            const x = CENTER + RADIUS * Math.cos(rad)
            const y = CENTER + RADIUS * Math.sin(rad)

            const dim = dimensions[node.key]

            // Visual config based on status
            let color = '#EBCFB2' // Default Apricot
            let opacity = 0.8
            let blur = 8
            let scale = 1
            let animType = 'breathe-calm'

            if (dim.status === 'unknown') {
                color = '#D1D5DB' // Grey
                opacity = 0.2
                blur = 15 // Heavy blur for "fog"
                scale = 0.8
                animType = 'float'
            } else if (dim.status === 'stable') {
                color = '#EBCFB2' // Apricot
                opacity = 0.9
                blur = 10
                scale = 1.1
                animType = 'breathe-calm'
            } else if (dim.status === 'fluctuating') {
                color = '#FCA5A5' // Soft Redish
                opacity = 0.8
                blur = 12
                scale = 1
                animType = 'pulse-fast'
            } else if (dim.status === 'needs_support') {
                color = '#93C5FD' // Soft Blue (Cooling/Need warmth) or Greyish
                opacity = 0.6
                blur = 6
                scale = 0.9
                animType = 'dim-glow'
            }

            return { ...node, x, y, dim, color, opacity, blur, scale, animType }
        })
    }, [dimensions])

    // Overall "Nebula" Health (if all unknown, it's a fog)
    const isfoggy = Object.values(dimensions).every(d => d.status === 'unknown')

    return (
        <div className="relative w-[300px] h-[300px] mx-auto flex items-center justify-center">

            {/* Background Atmosphere */}
            <motion.div
                className="absolute inset-0 rounded-full bg-white/40 blur-3xl"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <svg width="300" height="300" viewBox="0 0 300 300" className="overflow-visible">
                <defs>
                    <filter id="glow-blur" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="heavy-blur">
                        <feGaussianBlur stdDeviation="12" />
                    </filter>
                </defs>

                {/* Connecting Lines (The Web) */}
                <g opacity="0.15" stroke="#9CA3AF" strokeWidth="1">
                    {nodeVisuals.map((node, i) => {
                        const next = nodeVisuals[(i + 1) % nodeVisuals.length]
                        return (
                            <motion.line
                                key={`line-${i}`}
                                x1={node.x} y1={node.y}
                                x2={next.x} y2={next.y}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: isfoggy ? 0.05 : 0.2 }}
                                transition={{ duration: 2 }}
                            />
                        )
                    })}
                </g>

                {/* Nodes */}
                {nodeVisuals.map((node) => (
                    <motion.g
                        key={node.key}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: node.opacity,
                            scale: node.scale,
                        }}
                        transition={{ duration: 1 }}
                    >
                        {/* Core Circle */}
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r={isFinite(18 * node.scale) ? 18 * node.scale : 18} // Safety check
                            fill={node.color}
                            filter={node.dim.status === 'unknown' ? 'url(#heavy-blur)' : 'url(#glow-blur)'}
                            animate={
                                node.animType === 'breathe-calm' ? { scale: [1, 1.05, 1] } :
                                    node.animType === 'pulse-fast' ? { scale: [1, 0.95, 1], opacity: [0.8, 1, 0.8] } :
                                        node.animType === 'dim-glow' ? { opacity: [0.5, 0.7, 0.5] } :
                                            {}
                            }
                            transition={{
                                duration: node.animType === 'pulse-fast' ? 1.5 : 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                        {/* Label (Only visible if not unknown or if user detailed view - simplified here) */}
                        {node.dim.status !== 'unknown' && (
                            <text
                                x={node.x}
                                y={node.y + 35}
                                textAnchor="middle"
                                fill="#888"
                                fontSize="10"
                                className="font-medium tracking-widest uppercase opacity-70"
                            >
                                {node.dim.label}
                            </text>
                        )}
                    </motion.g>
                ))}
            </svg>

            {/* Central "Fog" Text if empty */}
            {isfoggy && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-xs text-gray-400 tracking-widest text-center opacity-60">
                        WAITING FOR SIGNAL<br />等待身体信号
                    </p>
                </div>
            )}
        </div>
    )
}
