import { motion } from 'framer-motion'
import { User, LogOut, ChevronRight, Save, Database, Moon, Bell, Stethoscope } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../stores/useAppStore'
import { cn } from '../lib/utils'
import { DigitalTwin } from '../components/ui/DigitalTwin'
import type { SkinType } from '../components/ui/DigitalTwin'

const SKINS: { id: SkinType; icon: string; title: string }[] = [
    { id: 'none', icon: '🚫', title: '原版' },
    { id: 'flower', icon: '🌺', title: '小红花' },
    { id: 'crown', icon: '👑', title: '皇冠' },
    { id: 'beret', icon: '🎨', title: '画家帽' },
    { id: 'headphones', icon: '🎧', title: '耳机' },
    { id: 'sprout', icon: '🌱', title: '小草' },
    { id: 'duck', icon: '🐥', title: '鸭鸭' },
    { id: 'wizard', icon: '🧙‍♂️', title: '巫师' },
    { id: 'catears', icon: '🐱', title: '猫耳' },
    { id: 'bow', icon: '🎀', title: '领结' },
    { id: 'glasses', icon: '🕶️', title: '墨镜' },
    { id: 'viking', icon: '🐮', title: '维京' },
    { id: 'chef', icon: '👨‍🍳', title: '厨师' },
    { id: 'party', icon: '🎉', title: '派对' },
    { id: 'halo', icon: '😇', title: '天使' },
    { id: 'devil', icon: '😈', title: '恶魔' },
    { id: 'propeller', icon: '🚁', title: '竹蜻蜓' },
    { id: 'grad', icon: '🎓', title: '博士' },
    { id: 'santa', icon: '🎅', title: '圣诞' },
    { id: 'bunny', icon: '🐰', title: '兔子' },
    { id: 'mushroom', icon: '🍄', title: '蘑菇' },
    { id: 'coffee', icon: '☕', title: '咖啡' },
    { id: 'idea', icon: '💡', title: '灵感' },
    { id: 'ninja', icon: '🥷', title: '忍者' },
    { id: 'astro', icon: '👨‍🚀', title: '宇航员' },
    { id: 'wreath', icon: '💐', title: '花环' },
    { id: 'tophat', icon: '🎩', title: '绅士' },
    { id: 'vr', icon: '👓', title: 'VR' },
    { id: 'bandana', icon: '🏴‍☠️', title: '海盗' },
    { id: 'mask', icon: '😴', title: '眼罩' },
    { id: 'egg', icon: '🍳', title: '荷包蛋' },
]

const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <section className="mb-8">
        <h3 className="text-xs font-bold text-[var(--text-light)] uppercase tracking-wider mb-3 px-1">{title}</h3>
        <div className="glass-card overflow-hidden">
            {children}
        </div>
    </section>
)

const SettingsItem = ({ icon: Icon, label, value, onClick, hasArrow = true }: { icon: React.ElementType, label: string, value?: string, onClick?: () => void, hasArrow?: boolean }) => (
    <div
        className="flex items-center justify-between p-4 bg-white/40 hover:bg-white/60 transition-colors border-b border-white/40 last:border-0 cursor-pointer"
        onClick={onClick}
    >
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--primary)] shadow-sm">
                <Icon size={16} />
            </div>
            <span className="text-sm font-medium">{label}</span>
        </div>
        <div className="flex items-center gap-2">
            {value && <span className="text-xs text-[var(--text-light)]">{value}</span>}
            {hasArrow && <ChevronRight size={16} className="text-[var(--text-light)] opacity-50" />}
        </div>
    </div>
)

export function Settings() {
    const { userName, setUserName, avatarSkin, setAvatarSkin, nextDoctorVisit, setNextDoctorVisit } = useAppStore()
    const [localName, setLocalName] = useState(userName)

    const handleSave = () => {
        setUserName(localName)
    }

    return (
        <motion.div
            className="page-container pb-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <header className="mb-8 pt-2 flex items-center justify-between">
                <h1 className="text-3xl font-bold">设置</h1>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <User size={20} className="text-[var(--text-light)]" />
                </div>
            </header>

            {/* Avatar Dress-up Area */}
            <section className="mb-8">
                <div className="glass-card p-6 flex flex-col items-center mb-6 bg-gradient-to-b from-white/60 to-white/30">
                    <DigitalTwin skin={avatarSkin} size={160} />
                    <div className="mt-4 text-center">
                        <h2 className="text-lg font-bold">{userName}</h2>
                        <p className="text-xs text-[var(--text-light)]">点击头像随机切换表情</p>
                    </div>
                </div>

                <h3 className="text-xs font-bold text-[var(--text-light)] uppercase tracking-wider mb-3 px-1">衣橱 ({SKINS.length})</h3>
                <div className="flex gap-3 overflow-x-auto pb-6 -mx-6 px-6 scrollbar-hide">
                    {SKINS.map((skin) => (
                        <button
                            key={skin.id}
                            onClick={() => setAvatarSkin(skin.id)}
                            className={cn(
                                "flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 border-2",
                                avatarSkin === skin.id
                                    ? "bg-white border-[var(--text)] shadow-lg scale-105"
                                    : "bg-white/50 border-transparent hover:bg-white hover:scale-105"
                            )}
                            title={skin.title}
                        >
                            {skin.icon}
                        </button>
                    ))}
                </div>
            </section>

            {/* Profile */}
            <SettingsSection title="个人信息">
                <div className="p-4 border-b border-white/40">
                    <label className="text-xs text-[var(--text-light)] mb-1.5 block">昵称</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={localName}
                            onChange={(e) => setLocalName(e.target.value)}
                            className="input py-2 text-sm"
                        />
                        <button onClick={handleSave} className="p-2 bg-[var(--primary)] text-white rounded-xl shadow-sm hover:scale-105 transition-transform">
                            <Save size={18} />
                        </button>
                    </div>
                </div>
            </SettingsSection>


            {/* Preferences */}
            <SettingsSection title="偏好设置">
                <SettingsItem icon={Bell} label="服药提醒" value="07:00" />
                <SettingsItem
                    icon={Stethoscope}
                    label="下次复查"
                    value={nextDoctorVisit}
                    onClick={() => {
                        const date = prompt('请输入下次复查日期 (YYYY-MM-DD)', nextDoctorVisit)
                        if (date) setNextDoctorVisit(date)
                    }}
                />
                <SettingsItem icon={Moon} label="深色模式" value="自动" />
                <SettingsItem icon={Database} label="数据备份" />
            </SettingsSection>

            {/* Danger Zone */}
            <div className="glass-card mb-8">
                <div className="p-4 flex items-center justify-center text-red-500 gap-2 cursor-pointer hover:bg-red-50 transition-colors">
                    <LogOut size={16} />
                    <span className="text-sm font-medium">清除所有数据</span>
                </div>
            </div>

            <p className="text-center text-xs text-[var(--text-light)]/50 pb-8">
                暖蝶 Warmth v2.0.0 (Build 20260103)
            </p>
        </motion.div>
    )
}
