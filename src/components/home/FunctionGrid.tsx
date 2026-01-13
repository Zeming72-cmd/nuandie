import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Smile, Calendar, Activity, TestTube } from 'lucide-react'

// Icon Wrappers with specific brand colors
const GridItem = ({ icon: Icon, label, color, bg, to, delay }: any) => {
    return (
        <Link to={to} className="block">
            <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay }}
                className={`flex flex-col items-center justify-center p-4 rounded-[24px] bg-white border border-gray-50 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] h-28 relative overflow-hidden group`}
            >
                <div className={`w-10 h-10 rounded-2xl ${bg} flex items-center justify-center ${color} mb-2 shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon size={20} strokeWidth={2.5} />
                </div>
                <span className="text-sm font-bold text-gray-700">{label}</span>

                {/* Hover Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-current ${color}`} />
            </motion.div>
        </Link>
    )
}

export function FunctionGrid() {
    return (
        <div className="grid grid-cols-2 gap-3">
            <GridItem
                icon={Smile}
                label="心情"
                color="text-amber-500"
                bg="bg-amber-50"
                to="/entry/mood"
                delay={0.1}
            />
            <GridItem
                icon={Calendar}
                label="经期"
                color="text-rose-500"
                bg="bg-rose-50"
                to="/entry/period"
                delay={0.2}
            />
            <GridItem
                icon={Activity}
                label="症状"
                color="text-emerald-500"
                bg="bg-emerald-50"
                to="/entry/symptom"
                delay={0.3}
            />
            <GridItem
                icon={TestTube}
                label="化验"
                color="text-blue-500"
                bg="bg-blue-50"
                to="/entry/lab"
                delay={0.4}
            />
        </div>
    )
}
