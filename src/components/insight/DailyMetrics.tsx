import { Activity, Pill, Heart, ThermometerSun } from 'lucide-react'
import { cn } from '../../lib/utils'

interface DailyMetricsProps {
    medTaken: boolean
    mood: string // 'stable' | 'anxious' | 'low'
    symptoms: string[]
    periodPhase: string // e.g., "Day 12" or "PMS"
}

export function DailyMetrics({ medTaken, mood, symptoms, periodPhase }: DailyMetricsProps) {
    return (
        <div className="grid grid-cols-2 gap-3">
            {/* Meds */}
            <div className="bg-white/50 rounded-2xl p-3 flex items-center gap-3 border border-white/50">
                <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                    medTaken ? "bg-emerald-100 text-emerald-600" : "bg-rose-50 text-rose-400"
                )}>
                    <Pill size={18} />
                </div>
                <div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Meds</div>
                    <div className="text-sm font-bold text-gray-700">{medTaken ? "已服药" : "待服用"}</div>
                </div>
            </div>

            {/* Period */}
            <div className="bg-white/50 rounded-2xl p-3 flex items-center gap-3 border border-white/50">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center">
                    <Activity size={18} />
                </div>
                <div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Cycle</div>
                    <div className="text-sm font-bold text-gray-700">{periodPhase}</div>
                </div>
            </div>

            {/* Mood */}
            <div className="bg-white/50 rounded-2xl p-3 flex items-center gap-3 border border-white/50">
                <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
                    <Heart size={18} />
                </div>
                <div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Mood</div>
                    <div className="text-sm font-bold text-gray-700">
                        {mood === 'stable' && '平静'}
                        {mood === 'anxious' && '波动'}
                        {mood === 'low' && '低落'}
                        {!mood && '-'}
                    </div>
                </div>
            </div>

            {/* Symptoms Load */}
            <div className="bg-white/50 rounded-2xl p-3 flex items-center gap-3 border border-white/50">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                    <ThermometerSun size={18} />
                </div>
                <div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Body</div>
                    <div className="text-sm font-bold text-gray-700">
                        {symptoms.length > 0 ? `${symptoms.length} 异常` : "无不适"}
                    </div>
                </div>
            </div>
        </div>
    )
}
