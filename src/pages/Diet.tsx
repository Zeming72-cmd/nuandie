import { motion } from 'framer-motion'
import { ChevronLeft, Info, AlertOctagon, CheckCircle2, XCircle, Search, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useBodyStore } from '../stores/useBodyStore'

// --- Scientific Data: Hypothyroidism & Anemia Taboos/Recommendations ---
// Source: Mayo Clinic, Thyroid.org, Healthline (Medical Nutrition Therapy)

// --- Scientific Data: Hypothyroidism & Anemia Taboos/Recommendations ---
// Source: Mayo Clinic, Thyroid.org, Healthline (Medical Nutrition Therapy)

export const DIET_DATA = {
    hypothyroidism: {
        avoid: [
            { name: '十字花科蔬菜 (生吃)', desc: '西兰花、卷心菜等含GOITROGENS，干扰碘吸收，必须煮熟食用', level: 'high' },
            { name: '大豆制品', desc: '干扰甲状腺激素吸收，服药前后4小时避免食用', level: 'medium' },
            { name: '高碘食物', desc: '海带、紫菜（如为桥本甲状腺炎需严格限制）', level: 'medium' },
            { name: '麸质', desc: '部分自身免疫性甲减患者对麸质敏感', level: 'low' },
        ],
        recommend: [
            { name: '巴西坚果', desc: '富含硒，辅助T4转化为T3', tags: ['补硒'] },
            { name: '海鱼', desc: '富含Omega-3，减轻炎症', tags: ['抗炎'] },
            { name: '鸡蛋', desc: '优质蛋白与酪氨酸', tags: ['基础'] },
        ]
    },
    anemia: {
        avoid: [
            { name: '浓茶/咖啡', desc: '含鞣酸，阻碍铁吸收，餐后1小时内禁饮', level: 'high' },
            { name: '高钙奶制品 (随餐)', desc: '钙会竞争性抑制铁吸收，建议分开食用', level: 'medium' },
        ],
        recommend: [
            { name: '红肉/肝脏', desc: '血红素铁，吸收率最高', tags: ['补铁'] },
            { name: '富含维C水果', desc: '柑橘、猕猴桃，促进非血红素铁吸收', tags: ['助吸'] },
            { name: '深绿叶菜', desc: '菠菜、甘蓝（富含叶酸和铁）', tags: ['叶酸'] },
        ]
    }
}

export function Diet() {
    const navigate = useNavigate()
    const { logs, labs } = useBodyStore() // Could use real lab data to toggle specific tabs
    const [activeTab, setActiveTab] = useState<'hypo' | 'anemia'>('hypo')

    // Determine status based on labs (simple mocked check or real if available)
    const hasHypo = (labs?.tsh || 0) > 4.5
    const hasAnemia = (labs?.hemoglobin || 120) < 115

    // Initialize active tab based on condition priority (Hypo > Anemia)
    // Use effect/state initialization is better to avoid flickering, but useState default is fine.
    // We can also just force it if we want custom initial state.
    // For now, let's just use the state hook with a function initializer if needed, 
    // or just let user switch. But let's add a badge if condition is active.

    const currentData = activeTab === 'hypo' ? DIET_DATA.hypothyroidism : DIET_DATA.anemia

    return (
        <div className="min-h-screen bg-[#F9FAFB] pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-30 border-b border-gray-100">
                <div className="pt-[env(safe-area-inset-top)] px-4 h-16 flex items-center justify-between">
                    <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full">
                        <ChevronLeft className="text-gray-800" />
                    </button>
                    <h1 className="font-bold text-lg text-gray-900">科学食补</h1>
                    <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full">
                        <Info size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-4 pb-0 items-end gap-6">
                    <TabButton active={activeTab === 'hypo'} onClick={() => setActiveTab('hypo')}>
                        甲状腺守护
                        {hasHypo && <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full" />}
                    </TabButton>
                    <TabButton active={activeTab === 'anemia'} onClick={() => setActiveTab('anemia')}>
                        补血养气
                        {hasAnemia && <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full" />}
                    </TabButton>
                </div>
            </div>

            <main className="px-4 pt-6 space-y-8">
                {/* 1. Status Card */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-[24px] p-6 text-white shadow-lg relative overflow-hidden ${activeTab === 'hypo' ? 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-purple-500/20'
                        : 'bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/20'
                        }`}
                >
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="text-white/80" size={18} />
                            <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                                {activeTab === 'hypo' ? 'Thyroid Care' : 'Iron Boost'}
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold mb-2">
                            {activeTab === 'hypo' ? '甲状腺营养重点' : '贫血调理重点'}
                        </h2>
                        <p className="text-sm opacity-90 leading-relaxed max-w-[90%]">
                            {activeTab === 'hypo'
                                ? '核心策略：保证药物吸收，补充微量元素硒，减轻自身免疫炎症。'
                                : '核心策略：增加血红素铁摄入，利用维C促进吸收，避开抑制剂。'}
                        </p>
                    </div>
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                </motion.div>

                {/* 2. Forbidden / Caution List (The strict part) */}
                <Section title="避雷警示" subtitle="严格控制摄入，避免影响病情" color="red">
                    <div className="space-y-3">
                        {currentData.avoid.map((item, idx) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-2xl p-4 border border-rose-100 shadow-sm flex items-start gap-4"
                            >
                                <div className="mt-1">
                                    {item.level === 'high' ? (
                                        <XCircle className="text-red-500" size={20} />
                                    ) : (
                                        <AlertOctagon className="text-orange-400" size={20} />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                                        {item.name}
                                        {item.level === 'high' && <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold">禁忌</span>}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* 3. Recommended List */}
                <Section title="优选食材" subtitle="科学搭配，加倍吸收" color="green">
                    <div className="grid grid-cols-1 gap-3">
                        {currentData.recommend.map((item, idx) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + idx * 0.1 }}
                                className="bg-white rounded-2xl p-4 border border-green-100 shadow-sm flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-bold text-lg">
                                        {item.name[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-sm">{item.name}</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                                    </div>
                                </div>
                                <CheckCircle2 className="text-green-500 opacity-0 sm:opacity-100" size={18} />
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* Ai entry */}
                <div className="bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100 text-center">
                    <p className="text-xs text-indigo-800 mb-2">想了解具体某种食物能不能吃？</p>
                    <button
                        onClick={() => navigate('/advisor')}
                        className="flex items-center justify-center gap-2 w-full bg-white text-indigo-600 font-bold py-2.5 rounded-xl border border-indigo-200 shadow-sm text-sm hover:bg-indigo-50 transition-colors"
                    >
                        <Search size={16} />
                        询问 Mono
                    </button>
                </div>
            </main>
        </div>
    )
}

function TabButton({ children, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex-1 py-3 text-sm font-bold relative transition-colors ${active ? 'text-gray-900' : 'text-gray-400'}`}
        >
            {children}
            {active && (
                <motion.div
                    layoutId="diet-tab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 mx-8 rounded-full"
                />
            )}
        </button>
    )
}

function Section({ title, subtitle, color, children }: any) {
    const colors = {
        red: 'text-rose-600 bg-rose-50',
        green: 'text-emerald-600 bg-emerald-50'
    }

    return (
        <section>
            <div className="flex items-baseline justify-between mb-4 px-1">
                <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
                <span className="text-xs text-gray-400 font-medium">{subtitle}</span>
            </div>
            {children}
        </section>
    )
}
