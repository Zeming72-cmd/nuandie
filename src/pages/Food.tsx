import { motion } from 'framer-motion'
import { useState } from 'react'
import { Search, Sparkles, ChevronRight, AlertTriangle, LayoutGrid, Loader2 } from 'lucide-react'
import { FOOD_CATEGORIES, type Food as FoodType } from '../data/foods'
import { cn } from '../lib/utils'
import { CategoryIcons, FoodIcons } from '../lib/icons'
import { useFoodStore } from '../stores/useFoodStore'
import { chat } from '../services/ai'

export function Food() {
    const {
        searchQuery,
        activeCategory,
        setSearchQuery,
        setActiveCategory,
        getFilteredFoods,
        addFood
    } = useFoodStore()

    const [isAiSearching, setIsAiSearching] = useState(false)
    const [aiError, setAiError] = useState<string | null>(null)

    const filteredFoods = getFilteredFoods()

    // Featured item (mock logic: pick first safe item)
    const featuredFood = filteredFoods.find(f => f.hashimotoSafe) || filteredFoods[0]

    const handleAiSearch = async () => {
        if (!searchQuery) return
        setIsAiSearching(true)
        setAiError(null)

        try {
            const prompt = `
            Analyze the food "${searchQuery}" for Hashimoto's Thyroiditis diet suitability. 
            Return a strictly valid JSON object (no markdown, no backticks) with this structure:
            {
                "id": "generated_${Date.now()}",
                "name": "${searchQuery}",
                "category": "one of: protein, seafood, vegetables, fruits, nuts, grains, dairy, or 'other'",
                "emoji": "an emoji representing the food",
                "hashimotoSafe": boolean,
                "benefits": ["benefit 1", "benefit 2"],
                "warning": "optional warning string if unsafe",
                "servingSize": "suggested serving size",
                "nutrients": { "nutrientName": "value" }
            }
            Translate content to Chinese. Ensure description is natural and friendly.
            `
            const response = await chat(prompt)
            // Attempt to clean markdown if present
            const cleanJson = response.content.replace(/```json/g, '').replace(/```/g, '').trim()
            const foodData = JSON.parse(cleanJson) as FoodType

            // Ensure ID is unique
            foodData.id = `ai_${Date.now()}`

            addFood(foodData)
            setSearchQuery('') // Clear search or keep it? Maybe keep it to show result.
            // If we keep search query, the new food should appear in filtered list immediately.

        } catch (err) {
            console.error(err)
            setAiError('AI分析失败，请稍后再试')
        } finally {
            setIsAiSearching(false)
        }
    }

    return (
        <motion.div
            className="min-h-screen pb-24 px-6 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-full border border-[var(--primary)]/30 text-[10px] font-bold text-[var(--primary)] uppercase tracking-wider">
                        饮食指南
                    </span>
                </div>
                <h1 className="text-3xl font-bold text-[var(--text)] mb-2">
                    食补灵感
                </h1>
                <p className="text-[var(--text-light)] text-sm leading-relaxed">
                    为桥本氏甲状腺炎量身定制的<br />营养科学指南。
                </p>
            </header>

            {/* Featured Hero Card (Only show if no search) */}
            {!searchQuery && featuredFood && (
                <div className="mb-10 group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-[32px] opacity-10 blur-xl group-hover:opacity-20 transition-opacity" />
                    <div className="relative glass-card p-6 overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                            <Sparkles size={120} strokeWidth={1} />
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-[var(--primary)] mb-4">
                                <Sparkles size={16} />
                                <span className="text-xs font-bold uppercase tracking-widest">今日推荐</span>
                            </div>

                            <h2 className="text-2xl font-bold mb-2">{featuredFood.name}</h2>
                            <p className="text-sm text-[var(--text-light)] mb-6 line-clamp-2 max-w-[80%]">
                                {featuredFood.benefits[0]}，是甲状腺健康的理想选择。
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-white/50 rounded-full">
                                    {(() => {
                                        const Icon = FoodIcons[featuredFood.id] || CategoryIcons[featuredFood.category as keyof typeof CategoryIcons] || LayoutGrid
                                        return <Icon size={24} className="text-[var(--primary)]" />
                                    })()}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-[var(--text-light)]">建议摄入</span>
                                    <span className="text-sm font-medium">{featuredFood.servingSize}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Search Bar */}
            <div className="sticky top-4 z-20 mb-8">
                <div className="glass-card flex items-center px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.04)] ring-1 ring-white/60 bg-white/80 backdrop-blur-md">
                    <Search size={18} className="text-[var(--text-light)]" />
                    <input
                        type="text"
                        placeholder="搜索食材、功效..."
                        className="flex-1 bg-transparent border-none outline-none ml-3 text-sm placeholder:text-slate-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && filteredFoods.length === 0 && handleAiSearch()}
                    />
                    {searchQuery && (
                        <div className="w-5 h-5 flex items-center justify-center text-[var(--text-light)] cursor-pointer" onClick={() => setSearchQuery('')}>
                            <span className="text-xs bg-slate-200 rounded-full w-4 h-4 flex items-center justify-center">×</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-3 mb-8 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
                {FOOD_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id
                    const Icon = CategoryIcons[cat.id as keyof typeof CategoryIcons] || LayoutGrid

                    return (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap",
                                isActive
                                    ? "bg-[var(--text)] text-white shadow-lg scale-105"
                                    : "bg-white/50 text-[var(--text-light)] hover:bg-white"
                            )}
                        >
                            <Icon size={14} strokeWidth={2.5} />
                            <span className="text-xs font-bold">{cat.name}</span>
                        </button>
                    )
                })}
            </div>

            {/* Masonry-ish Grid */}
            <div className="grid grid-cols-1 gap-4">
                {filteredFoods.map((food, i) => (
                    <motion.div
                        key={food.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="glass-card p-0 flex items-stretch overflow-hidden group cursor-pointer hover:shadow-lg transition-all"
                    >
                        {/* Left Color Strip */}
                        <div className={cn(
                            "w-1.5",
                            food.hashimotoSafe ? "bg-emerald-400" : "bg-amber-400"
                        )} />

                        <div className="flex-1 p-5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 text-2xl">
                                    {food.emoji || (() => {
                                        const Icon = FoodIcons[food.id] || CategoryIcons[food.category as keyof typeof CategoryIcons] || LayoutGrid
                                        return <Icon size={22} className="text-[var(--text)] opacity-80" />
                                    })()}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-[var(--text)] mb-1 flex items-center gap-2">
                                        {food.name}
                                        {!food.hashimotoSafe && <AlertTriangle size={12} className="text-amber-500" />}
                                    </h3>
                                    <p className="text-xs text-[var(--text-light)] line-clamp-1">
                                        {food.benefits.join(' · ')}
                                    </p>
                                </div>
                            </div>

                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                                <ChevronRight size={16} className="text-[var(--text-light)]" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* No Results & AI Trigger */}
            {filteredFoods.length === 0 && searchQuery && (
                <div className="text-center py-12">
                    <p className="text-[var(--text-light)] mb-6 text-sm">暂未收录该食材</p>

                    <button
                        onClick={handleAiSearch}
                        disabled={isAiSearching}
                        className="mx-auto flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-white rounded-2xl shadow-lg hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isAiSearching ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                <span className="font-bold text-sm">AI查询中...</span>
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                <span className="font-bold text-sm">AI查询 "{searchQuery}"</span>
                            </>
                        )}
                    </button>
                    {aiError && <p className="text-red-500 text-xs mt-4">{aiError}</p>}
                </div>
            )}

            {filteredFoods.length === 0 && !searchQuery && (
                <div className="text-center py-20 text-[var(--text-light)]">
                    <p>未找到相关食材</p>
                </div>
            )}
        </motion.div>
    )
}
