import { motion } from 'framer-motion'
import { ArrowLeft, Camera, ChevronRight, User, LogOut, Bot, Calendar, Pill, Trash2, CloudUpload } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState, useRef } from 'react'
import { useBodyStore } from '../stores/useBodyStore'
import { useAppStore } from '../stores/useAppStore'
import { InfoSection } from '../components/settings/InfoSection'
import { ConfirmModal } from '../components/common/Modal'
import { DigitalTwin } from '../components/ui/DigitalTwin'

export function Settings() {
    const navigate = useNavigate()
    const { labs } = useBodyStore()
    const { logout, userAvatar, setUserAvatar, userName, avatarSkin, nextDoctorVisit, setNextDoctorVisit, syncToCloud } = useAppStore()
    const fileInputRef = useRef<HTMLInputElement>(null)
    // removed local avatar state

    // Popup States
    const [showCheckupModal, setShowCheckupModal] = useState(false)
    const [showreportModal, setShowReportModal] = useState(false)
    const [showInfoModal, setShowInfoModal] = useState(false)
    const [showClearDataModal, setShowClearDataModal] = useState(false)
    const [showLogoutModal, setShowLogoutModal] = useState(false)
    const [isSyncing, setIsSyncing] = useState<boolean | string>(false) // New state for sync loading

    // ... (keep intermediate code) ...

    // In the return:

    const lastCheckup = labs?.lastUpdated ? new Date(labs.lastUpdated).toLocaleDateString() : '未记录'

    // Temporary state for the modal input
    const [tempNextCheckup, setTempNextCheckup] = useState('')

    const handleAvatarClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserAvatar(reader.result as string)
            };
            reader.readAsDataURL(file);
        }
    }

    return (
        <div className="min-h-screen bg-[#F9FAFB] pb-24 font-sans">
            {/* 1. Immersive Header */}
            <div className="relative overflow-hidden bg-white pb-8 rounded-b-[40px] shadow-sm z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 via-purple-50/30 to-blue-50/20 pointer-events-none" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="relative px-6 pt-[env(safe-area-inset-top)]">
                    <div className="flex items-center justify-between py-4 mb-4">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate(-1)}
                            className="relative z-50 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-gray-100"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-700" />
                        </motion.button>
                        <h1 className="text-base font-bold text-gray-900">个人中心</h1>
                        <div className="w-10"></div>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <motion.div className="relative mb-4 group cursor-pointer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleAvatarClick}>
                            <div className="w-24 h-24 rounded-full p-1 bg-white shadow-xl ring-1 ring-gray-100">
                                <img src={userAvatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-0 bg-gray-900 text-white p-2 rounded-full shadow-lg border-2 border-white"><Camera size={14} /></div>
                            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                        </motion.div>
                        <h2 className="text-xl font-bold text-gray-900 mb-1">{userName}</h2>
                        {/* Body Info Shortcut */}
                        <button onClick={handleAvatarClick} className="text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-full mt-2 hover:bg-gray-100 transition-colors">
                            点击头像更换
                        </button>
                    </div>
                </div>
            </div>

            <main className="px-4 -mt-6 relative z-20 space-y-5">
                {/* 2. AI Companion Section */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/90 backdrop-blur-xl rounded-[24px] p-5 shadow-sm border border-white/50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600"><Bot size={18} /></div>
                        <h3 className="font-bold text-gray-900">Mono 伙伴</h3>
                    </div>

                    <div
                        onClick={() => navigate('/mall')}
                        className="relative h-24 rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-50 to-white border border-indigo-50 group cursor-pointer hover:shadow-md transition-all flex items-center justify-between px-6"
                    >
                        <div>
                            <p className="text-base font-bold text-indigo-900">
                                艺术衣橱
                            </p>
                            <p className="text-xs text-indigo-400 mt-1">点击去商城更换形象</p>
                        </div>
                        <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform overflow-hidden border border-indigo-100">
                            {/* Show current Mono Avatar here */}
                            <div className="scale-50 transform origin-center">
                                <DigitalTwin skin={avatarSkin} size={40} />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 3. Functional Settings */}
                <div className="space-y-3">
                    <SettingsGroup title="健康管理" delay={0.2}>
                        <SettingsItem icon={User} color="text-blue-500" bg="bg-blue-50" label="身体档案" onClick={() => setShowInfoModal(true)} value={lastCheckup} />
                        <SettingsItem icon={Calendar} color="text-rose-500" bg="bg-rose-50" label="复诊设置" onClick={() => {
                            setTempNextCheckup(nextDoctorVisit || '')
                            setShowCheckupModal(true)
                        }} value={nextDoctorVisit || '未设置'} />
                        <SettingsItem icon={Pill} color="text-amber-500" bg="bg-amber-50" label="服药设置" onClick={() => navigate('/settings/medications')} />
                        <SettingsItem
                            icon={CloudUpload}
                            color="text-indigo-500"
                            bg="bg-indigo-50"
                            label={isSyncing === 'success' ? "同步成功" : isSyncing ? "同步中..." : "立即同步"}
                            value={isSyncing === 'success' ? "已备份" : isSyncing ? "..." : "云端备份"}
                            onClick={async () => {
                                if (isSyncing) return;
                                setIsSyncing(true);
                                try {
                                    await syncToCloud();
                                    setIsSyncing('success');
                                    setTimeout(() => setIsSyncing(false), 2000);
                                } catch (e) {
                                    setIsSyncing(false);
                                    alert('同步失败，请检查网络');
                                }
                            }}
                        />
                    </SettingsGroup>

                    {/* Clear Data Button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        onClick={() => setShowClearDataModal(true)}
                        className="w-full bg-white rounded-[20px] p-4 flex items-center justify-center gap-2 text-orange-500 font-bold shadow-sm mt-4 hover:bg-orange-50 transition-colors"
                    >
                        <Trash2 size={18} />
                        清除所有数据
                    </motion.button>

                    {/* Logout Button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        onClick={() => setShowLogoutModal(true)}
                        className="w-full bg-white rounded-[20px] p-4 flex items-center justify-center gap-2 text-red-500 font-bold shadow-sm mt-3 hover:bg-red-50 transition-colors"
                    >
                        <LogOut size={18} />
                        退出登录
                    </motion.button>
                </div>
            </main>

            {/* --- Modals for Settings --- */}
            {/* 0. Info Modal (Body Profile) */}
            {showInfoModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl p-0 w-full max-w-sm shadow-xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-900">身体档案</h3>
                            <button onClick={() => setShowInfoModal(false)} className="text-gray-500 hover:text-gray-700">完成</button>
                        </div>
                        <div className="p-0 max-h-[70vh] overflow-y-auto">
                            <InfoSection />
                        </div>
                    </div>
                </div>
            )}

            {/* 1. Date Picker Modal */}
            {showCheckupModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-xl animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">设置复查日期</h3>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 mb-6 text-base"
                            value={tempNextCheckup}
                            onChange={(e) => setTempNextCheckup(e.target.value)}
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowCheckupModal(false)}
                                className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl"
                            >
                                取消
                            </button>
                            <button
                                onClick={() => {
                                    const dateToSave = tempNextCheckup || '';
                                    setNextDoctorVisit(dateToSave);
                                    setShowCheckupModal(false);
                                    // Trigger cloud sync ensuring it saves the EMPTY string if cleared
                                    useAppStore.getState().syncToCloud();
                                }}
                                className="flex-1 py-2.5 bg-gray-900 text-white font-bold rounded-xl"
                            >
                                确认
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {/* 2. Report Summary Modal */}
            {
                showreportModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
                        <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-xl animate-in fade-in zoom-in-95 duration-200">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">最近身体信息</h3>
                            <p className="text-xs text-gray-500 mb-4">记录时间: {lastCheckup}</p>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center p-3 bg-blue-50/50 rounded-xl">
                                    <span className="text-sm text-gray-600">TSH</span>
                                    <span className="text-sm font-bold text-gray-900">{labs?.tsh || '--'} mIU/L</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-purple-50/50 rounded-xl">
                                    <span className="text-sm text-gray-600">FT3</span>
                                    <span className="text-sm font-bold text-gray-900">{labs?.ft3 || '--'} pmol/L</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-pink-50/50 rounded-xl">
                                    <span className="text-sm text-gray-600">血红蛋白</span>
                                    <span className="text-sm font-bold text-gray-900">{labs?.hemoglobin || '--'} g/L</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowReportModal(false)}
                                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl"
                                >
                                    关闭
                                </button>
                                <button
                                    onClick={() => {
                                        setShowReportModal(false)
                                        navigate('/summary')
                                    }}
                                    className="flex-1 py-2.5 bg-blue-500 text-white font-bold rounded-xl"
                                >
                                    查看全部
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Clear Data Confirmation Modal */}
            <ConfirmModal
                isOpen={showClearDataModal}
                onClose={() => setShowClearDataModal(false)}
                onConfirm={async () => {
                    await useAppStore.getState().clearAllData();
                    setShowClearDataModal(false);
                    // Show a simple native alert for now as a robust feedback mechanism
                    // Or ideally a custom toast if available, but native alert is undeniable proof it finished.
                    // For better UX, let's just use window.alert temporarily or a console confirmation if unwanted.
                    // The user said "Unable to determine", so explicit feedback is key. 
                    setTimeout(() => alert('所有数据已清除，账号保持登录状态。'), 100);
                }}
                title="清除数据"
                message="此操作将清空您的所有健康记录、聊天记录和个性化设置，但会保留您的登录状态。云端备份也将同步清空。"
                confirmText="确认清空"
                cancelText="取消"
                type="danger"
            />

            {/* Logout Confirmation Modal */}
            <ConfirmModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={async () => {
                    await logout()
                    navigate('/login')
                }}
                title="退出登录"
                message="退出后您的本地数据将保留，但如需同步数据需要重新登录。"
                confirmText="退出登录"
                cancelText="取消"
                type="warning"
            />
        </div >
    )
}

function SettingsGroup({ title, children, delay }: any) {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="bg-white/90 backdrop-blur-xl rounded-[24px] overflow-hidden shadow-sm border border-white/50">
            <div className="px-5 py-3 border-b border-gray-50 bg-gray-50/50"><span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</span></div>
            <div className="p-2">{children}</div>
        </motion.div>
    )
}

function SettingsItem({ icon: Icon, color, bg, label, value, onClick }: any) {
    return (
        <div onClick={onClick} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${bg} flex items-center justify-center ${color}`}><Icon size={18} /></div>
                <span className="text-sm font-bold text-gray-700 group-hover:text-gray-900 transition-colors">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                {value && <span className="text-xs font-bold text-gray-400">{value}</span>}
                <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
            </div>
        </div>
    )
}
