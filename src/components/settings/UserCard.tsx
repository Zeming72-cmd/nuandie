import { Edit2, Sparkles, Wand2 } from 'lucide-react'
import { MonoAvatar } from '../ui/MonoAvatar'
import { useAppStore } from '../../stores/useAppStore'

export function UserCard() {
    const { userName, avatarSkin, setAvatarSkin } = useAppStore()

    const handleRandomizeSkin = () => {
        const skins = ['original', 'flower', 'crown', 'hat', 'headphones', 'glasses']
        const randomSkin = skins[Math.floor(Math.random() * skins.length)]
        setAvatarSkin(randomSkin)
    }

    return (
        <div className="relative overflow-hidden text-center bg-white rounded-2xl p-6 mb-4 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-50">
            <div className="absolute top-4 right-4 z-10">
                <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                    <Edit2 size={14} />
                </button>
            </div>

            <div className="mb-4 relative w-28 h-28 mx-auto">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-gray-50 to-white border-2 border-white shadow-sm flex items-center justify-center">
                    <MonoAvatar size={80} skin={avatarSkin} />
                </div>
                <button
                    onClick={handleRandomizeSkin}
                    className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-500 shadow-md border border-gray-100 hover:scale-110 active:scale-95 transition-all"
                    title="随机换装"
                >
                    <Wand2 size={14} />
                </button>
            </div>

            <div className="mt-2">
                <h2 className="text-lg font-bold text-gray-900">{userName || '用户'}</h2>
                <div className="flex items-center justify-center gap-1 mt-1 text-xs text-gray-400">
                    <Sparkles size={10} />
                    <p>今天也是充满活力的一天</p>
                </div>
            </div>
        </div>
    )
}
