import { useState } from 'react'
import { Shirt } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { DigitalTwin } from '../ui/DigitalTwin'

// --- WardrobeItem Subcomponent ---
interface WardrobeItemProps {
    item: { id: string; name: string; category: string }
    selected?: boolean
    onSelect: () => void
}

function WardrobeItem({ item, selected, onSelect }: WardrobeItemProps) {
    return (
        <button
            onClick={onSelect}
            className={`group relative flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${selected
                ? 'border-emerald-500 bg-emerald-50/50 shadow-sm'
                : 'border-transparent bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
        >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110 ${selected ? 'bg-white shadow-sm ring-2 ring-emerald-100' : 'bg-white border border-gray-100'}`}>
                <div className="w-16 h-16 mt-2">
                    <DigitalTwin size={64} skin={item.id} />
                </div>
            </div>
            <span className={`text-[10px] font-medium leading-tight text-center ${selected ? 'text-emerald-700' : 'text-gray-500'}`}>
                {item.name}
            </span>
            {selected && (
                <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            )}
        </button>
    )
}

// --- WardrobeSection Component ---
export function WardrobeSection() {
    const [activeTab, setActiveTab] = useState<'featured' | 'all' | 'category'>('featured')
    const { avatarSkin, setAvatarSkin } = useAppStore()

    const mockItems = [
        { id: 'original', name: '原版', category: 'special' },
        { id: 'flower', name: '小红花', category: 'head' },
        { id: 'crown', name: '皇冠', category: 'head' },
        { id: 'hat', name: '画家帽', category: 'head' },
        { id: 'headphones', name: '耳机', category: 'accessory' },
        { id: 'glasses', name: '眼镜', category: 'accessory' },
    ]

    const featuredItems = mockItems.slice(0, 5)

    return (
        <section className="bg-white rounded-2xl p-5 mb-4 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-50">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <Shirt size={18} className="text-gray-400" />
                    <h3 className="text-sm font-bold text-gray-900">衣橱 <span className="text-xs font-normal text-gray-400">({mockItems.length})</span></h3>
                </div>

                <div className="flex bg-gray-100/80 p-0.5 rounded-lg border border-gray-100">
                    {[
                        { id: 'featured', label: '推荐' },
                        { id: 'all', label: '全部' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`px-3 py-1 rounded-md text-[10px] font-medium transition-all ${activeTab === tab.id
                                ? 'bg-white text-gray-900 shadow-sm border border-gray-100'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
                {(activeTab === 'featured' ? featuredItems : mockItems).map(item => (
                    <WardrobeItem
                        key={item.id}
                        item={item}
                        selected={avatarSkin === item.id}
                        onSelect={() => setAvatarSkin(item.id)}
                    />
                ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-50 text-center">
                <button className="text-xs text-blue-500 hover:text-blue-600 font-medium">
                    前往商店获取更多
                </button>
            </div>
        </section>
    )
}
