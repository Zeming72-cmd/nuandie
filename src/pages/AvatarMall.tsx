import { motion } from 'framer-motion'
import { ChevronLeft, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { DigitalTwin } from '../components/ui/DigitalTwin'
import { useAppStore } from '../stores/useAppStore'

const SKINS = [
    { id: 'none', icon: '/src/assets/avatars/avatar_default.png', title: '原版' },
    { id: 'flower', icon: '/src/assets/avatars/avatar_flower.png', title: '小红花' },
    { id: 'crown', icon: '/src/assets/avatars/avatar_crown.png', title: '皇冠' },
    { id: 'beret', icon: '/src/assets/avatars/avatar_beret.png', title: '画家帽' },
    { id: 'headphones', icon: '/src/assets/avatars/avatar_headphones.png', title: '耳机' },
    { id: 'sprout', icon: '/src/assets/avatars/avatar_sprout.png', title: '小草' },
    { id: 'duck', icon: '/src/assets/avatars/avatar_duck.png', title: '鸭鸭' },
    { id: 'wizard', icon: '/src/assets/avatars/avatar_wizard.png', title: '巫师' },
    { id: 'catears', icon: '/src/assets/avatars/avatar_catears.png', title: '猫耳' },
    { id: 'bow', icon: '/src/assets/avatars/avatar_bow.png', title: '领结' },
    { id: 'glasses', icon: '/src/assets/avatars/avatar_glasses.png', title: '墨镜' },
    { id: 'propeller', icon: '/src/assets/avatars/avatar_propeller.png', title: '竹蜻蜓' },
    { id: 'coffee', icon: '/src/assets/avatars/avatar_coffee.png', title: '咖啡' },
    { id: 'party', icon: '/src/assets/avatars/avatar_party.png', title: '派对' },
]

export function AvatarMall() {
    const navigate = useNavigate()
    const { avatarSkin, setAvatarSkin } = useAppStore()

    return (
        <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center relative overflow-hidden">
            {/* Header */}
            <header className="absolute top-0 left-0 right-0 z-10 pt-[env(safe-area-inset-top)] px-4 h-20 flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur rounded-full shadow-sm hover:bg-white transition-colors"
                >
                    <ChevronLeft className="text-gray-700" size={24} />
                </button>
                <h1 className="text-lg font-bold text-gray-900 tracking-wide">艺术衣橱</h1>
                {/* Removed share button temporarily */}
                <div className="w-10" />
            </header>

            {/* Stage Area */}
            <div className="flex-1 w-full flex flex-col items-center justify-center pb-32 relative">
                {/* Background Decor */}
                <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
                    <div className="w-96 h-96 bg-gradient-to-tr from-rose-100 to-indigo-100 rounded-full blur-[100px]" />
                </div>

                <motion.div
                    className="relative z-10"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                >
                    <div className="bg-white p-8 rounded-full shadow-2xl shadow-rose-500/10 border-4 border-white">
                        <DigitalTwin size={240} skin={avatarSkin} />
                    </div>

                    {/* Info Tag */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={avatarSkin}
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                    >
                        <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                            <Sparkles size={12} className="text-yellow-400" />
                            {SKINS.find(s => s.id === avatarSkin)?.title || '未命名'}
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Dock Area */}
            <div className="fixed bottom-8 left-4 right-4 z-20">
                <div className="bg-white/90 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-4">
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                        {SKINS.map((skin) => (
                            <button
                                key={skin.id}
                                onClick={() => setAvatarSkin(skin.id)}
                                className={`flex-shrink-0 w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 snap-center ${avatarSkin === skin.id
                                    ? 'bg-gray-900 text-white shadow-lg scale-105'
                                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                                    }`}
                            >
                                <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
                                    <div className="scale-[0.25] transform origin-center">
                                        <DigitalTwin skin={skin.id} size={120} />
                                    </div>
                                </div>
                                <span className={`text-[10px] font-bold ${avatarSkin === skin.id ? 'text-gray-300' : 'text-gray-400'}`}>
                                    {skin.title}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
                <p className="text-center text-[10px] text-gray-400 mt-4 font-medium">
                    左右滑动选择更多装扮
                </p>
            </div>
        </div >
    )
}
