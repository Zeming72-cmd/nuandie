import { useState } from 'react'
import { DataEntryLayout } from './DataEntryLayout'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { motion } from 'framer-motion'
import { Battery, Snowflake, CloudFog, Moon, Activity } from 'lucide-react'

// Common Thyroid Symptoms
const SYMPTOMS = [
    { id: 'fatigue', label: '疲劳', icon: Battery },
    { id: 'cold', label: '怕冷', icon: Snowflake },
    { id: 'brain_fog', label: '脑雾', icon: CloudFog },
    { id: 'insomnia', label: '失眠', icon: Moon },
    { id: 'palpitation', label: '心悸', icon: Activity },
]

export function SymptomEntry() {
    const navigate = useNavigate()
    const { addLog } = useBodyStore()
    const [selected, setSelected] = useState<string[]>([])

    const toggle = (id: string) => {
        setSelected(prev =>
            prev.includes(id)
                ? prev.filter(x => x !== id)
                : [...prev, id]
        )
    }

    const handleSave = () => {
        // Only saving IDs for now, no complex object
        addLog({ symptoms: selected })
        navigate('/summary')
    }

    return (
        <DataEntryLayout
            title="身体有哪些信号？"
            subtitle="不需要记录频率，只需捕捉当下的感受"
            onSave={handleSave}
            saveLabel={selected.length > 0 ? `记录 ${selected.length} 个信号` : "无特殊不适"}
        >
            <div className="w-full grid grid-cols-2 gap-4">
                {SYMPTOMS.map((sym) => {
                    const isActive = selected.includes(sym.id)
                    return (
                        <motion.button
                            key={sym.id}
                            onClick={() => toggle(sym.id)}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                "aspect-square rounded-[32px] flex flex-col items-center justify-center gap-3 border transition-all duration-300 relative overflow-hidden",
                                isActive
                                    ? "bg-white border-transparent shadow-md shadow-[var(--primary)]/10"
                                    : "bg-white/40 border-transparent hover:bg-white/60"
                            )}
                        >
                            <div className={cn(
                                "w-12 h-12 rounded-full flex items-center justify-center transition-colors text-2xl",
                                isActive ? "bg-[var(--primary-light)] text-[var(--text-primary)]" : "bg-black/5 text-gray-400"
                            )}>
                                {/* Using Lucide icons instead of text emoji if possible, but simplicity works */}
                                <sym.icon size={24} strokeWidth={1.5} />
                            </div>

                            <span className={cn(
                                "font-medium text-sm transition-colors",
                                isActive ? "text-[var(--text-primary)]" : "text-gray-400"
                            )}>
                                {sym.label}
                            </span>

                            {/* Active Indicator Dot */}
                            {isActive && (
                                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[var(--primary)]" />
                            )}
                        </motion.button>
                    )
                })}
            </div>

            <div className="h-6" /> {/* Spacer */}
        </DataEntryLayout>
    )
}
