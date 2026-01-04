import { CheckCircle2, XCircle } from 'lucide-react'

interface DietItem {
    name: string
    reason: string
}

interface DietaryCardProps {
    recommend: DietItem[]
    avoid: DietItem[]
}

export function DietaryCard({ recommend, avoid }: DietaryCardProps) {
    return (
        <div className="space-y-4">
            {/* Recommended */}
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="font-bold text-emerald-800">今日宜食</span>
                </div>
                <div className="space-y-2">
                    {recommend.map((item, i) => (
                        <div key={i} className="flex justify-between items-start text-sm">
                            <span className="font-bold text-gray-700">{item.name}</span>
                            <span className="text-emerald-600/80 text-xs text-right max-w-[150px]">{item.reason}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Avoid */}
            <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                    <XCircle size={18} className="text-rose-500" />
                    <span className="font-bold text-rose-800">今日少食</span>
                </div>
                <div className="space-y-2">
                    {avoid.map((item, i) => (
                        <div key={i} className="flex justify-between items-start text-sm">
                            <span className="font-bold text-gray-700">{item.name}</span>
                            <span className="text-rose-600/80 text-xs text-right max-w-[150px]">{item.reason}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
