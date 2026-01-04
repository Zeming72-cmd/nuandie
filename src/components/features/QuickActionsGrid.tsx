import { motion } from 'framer-motion'
import { Heart, Calendar, Stethoscope, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../base'

interface QuickAction {
    id: string
    icon: React.ReactNode
    title: string
    subtitle: string
    to?: string
    isPlaceholder?: boolean
}

const actions: QuickAction[] = [
    {
        id: 'mood',
        icon: <Heart size={20} />,
        title: '记录心情',
        subtitle: '今天感觉怎么样',
        to: '/advisor',
        isPlaceholder: true,
    },
    {
        id: 'period',
        icon: <Calendar size={20} />,
        title: '记录经期',
        subtitle: '追踪周期变化',
        to: '/period',
    },
    {
        id: 'symptom',
        icon: <Stethoscope size={20} />,
        title: '记录症状',
        subtitle: '身体的小信号',
        to: '/period',
        isPlaceholder: true,
    },
    {
        id: 'lab',
        icon: <FileText size={20} />,
        title: '化验/医嘱',
        subtitle: '记录检查结果',
        to: '/advisor',
        isPlaceholder: true,
    },
]

export function QuickActionsGrid() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <div>
            <h3 className="text-sm font-semibold text-[var(--text-muted)] mb-3 px-1">
                快速记录
            </h3>
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 gap-3"
            >
                {actions.map((action) => (
                    <motion.div key={action.id} variants={item}>
                        {action.to ? (
                            <Link to={action.to} className="block h-full">
                                <Card
                                    padding="md"
                                    className="quick-action-card h-full flex flex-col justify-between min-h-[110px] group"
                                >
                                    <div className="text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors">
                                        {action.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-sm text-[var(--text)] mb-0.5">
                                            {action.title}
                                        </h4>
                                        <p className="text-xs text-[var(--text-muted)] leading-tight">
                                            {action.subtitle}
                                        </p>
                                    </div>
                                </Card>
                            </Link>
                        ) : (
                            <Card
                                padding="md"
                                className="quick-action-card h-full flex flex-col justify-between min-h-[110px] opacity-50 cursor-not-allowed"
                            >
                                <div className="text-[var(--text-muted)]">
                                    {action.icon}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-[var(--text)] mb-0.5">
                                        {action.title}
                                    </h4>
                                    <p className="text-xs text-[var(--text-muted)] leading-tight">
                                        {action.subtitle}
                                    </p>
                                </div>
                            </Card>
                        )}
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}
