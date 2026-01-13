import { useState } from 'react'
import { Bell, Globe, Cloud, Lock, LogOut, Trash2, ChevronRight, Settings as SettingsIcon } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { useNavigate } from 'react-router-dom'
import { ConfirmModal, AlertModal } from '../common/Modal'

// --- PreferenceItem Subcomponent ---
interface PreferenceItemProps {
    icon: any
    label: string
    description?: string
    type?: 'toggle' | 'select' | 'action' | 'link'
    value?: boolean | string
    options?: string[]
    actionLabel?: string
    onAction?: () => void
    onChange?: (val: any) => void
    danger?: boolean
}

function PreferenceItem({ icon: Icon, label, description, type = 'toggle', value, options, actionLabel, onAction, onChange, danger = false }: PreferenceItemProps) {
    return (
        <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3 flex-1 overflow-hidden">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${danger ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-500'}`}>
                    <Icon size={16} />
                </div>
                <div className="min-w-0">
                    <h4 className={`text-sm font-medium truncate ${danger ? 'text-red-600' : 'text-gray-900'}`}>{label}</h4>
                    {description && <p className="text-[10px] text-gray-400 truncate">{description}</p>}
                </div>
            </div>

            <div className="ml-3 shrink-0">
                {type === 'toggle' && (
                    <button
                        onClick={() => onChange?.(!value)}
                        className={`w-10 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${value ? 'bg-emerald-500' : 'bg-gray-200'}`}
                    >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-sm absolute top-1 transition-transform duration-300 ${value ? 'left-[22px]' : 'left-1'}`} />
                    </button>
                )}

                {type === 'select' && (
                    <div className="relative">
                        <select
                            value={value as string}
                            onChange={(e) => onChange?.(e.target.value)}
                            className="appearance-none bg-gray-50 border border-gray-200 text-gray-600 text-xs py-1.5 pl-3 pr-7 rounded-lg focus:outline-none focus:border-emerald-500"
                        >
                            {options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                        <ChevronRight size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                )}

                {type === 'action' && (
                    <button
                        onClick={onAction}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${danger
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {actionLabel}
                    </button>
                )}

                {type === 'link' && (
                    <ChevronRight size={16} className="text-gray-300" />
                )}
            </div>
        </div>
    )
}

export function Preferences() {
    const { isLoggedIn, syncToCloud, logout } = useAppStore()
    const navigate = useNavigate()
    const [notifications, setNotifications] = useState(true)
    const [language, setLanguage] = useState('中文')
    const [showSyncAlert, setShowSyncAlert] = useState(false)
    const [showLogoutModal, setShowLogoutModal] = useState(false)
    const [showClearDataModal, setShowClearDataModal] = useState(false)

    // Handlers
    const handleSync = async () => {
        if (!isLoggedIn) {
            navigate('/login')
            return
        }
        await syncToCloud()
        setShowSyncAlert(true)
    }

    const handleLogout = () => {
        setShowLogoutModal(true)
    }

    const handleClearData = () => {
        setShowClearDataModal(true)
    }

    return (
        <section className="bg-white rounded-2xl p-5 mb-8 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-50">
            <div className="flex items-center gap-2 mb-4 px-1">
                <SettingsIcon size={18} className="text-gray-400" />
                <h3 className="text-sm font-bold text-gray-900">系统设置</h3>
            </div>

            <div className="space-y-1">
                <PreferenceItem
                    icon={Bell}
                    label="通知提醒"
                    type="toggle"
                    value={notifications}
                    onChange={setNotifications}
                />

                <PreferenceItem
                    icon={Globe}
                    label="语言语言"
                    type="select"
                    value={language}
                    options={['中文', 'English', '日本語']}
                    onChange={setLanguage}
                />

                <div className="h-px bg-gray-50 my-2" />

                <PreferenceItem
                    icon={Cloud}
                    label={isLoggedIn ? "数据同步" : "未登录"}
                    description={isLoggedIn ? "点击立即同步" : "登录以开启云同步"}
                    type="action"
                    actionLabel={isLoggedIn ? "同步" : "登录"}
                    onAction={isLoggedIn ? handleSync : () => navigate('/login')}
                />

                <PreferenceItem
                    icon={Lock}
                    label="隐私与安全"
                    type="link"
                />

                <div className="h-px bg-gray-50 my-2" />

                <PreferenceItem
                    icon={LogOut}
                    label="退出帐号"
                    type="action"
                    actionLabel="退出"
                    onAction={handleLogout}
                    danger={true}
                />

                <PreferenceItem
                    icon={Trash2}
                    label="重置应用"
                    type="action"
                    actionLabel="清除"
                    onAction={handleClearData}
                    danger={true}
                />
            </div>

            {/* Sync Success Alert */}
            <AlertModal
                isOpen={showSyncAlert}
                onClose={() => setShowSyncAlert(false)}
                title="同步成功"
                message="您的数据已成功同步到云端。"
                buttonText="好的"
                type="success"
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
                message="退出后您的本地数据将保留，但云同步将暂停。"
                confirmText="退出登录"
                cancelText="取消"
                type="warning"
            />

            {/* Clear Data Confirmation Modal */}
            <ConfirmModal
                isOpen={showClearDataModal}
                onClose={() => setShowClearDataModal(false)}
                onConfirm={() => {
                    localStorage.clear()
                    window.location.reload()
                }}
                title="清除所有数据"
                message="此操作将删除您的所有本地数据且无法恢复，请谨慎操作。"
                confirmText="确认清除"
                cancelText="取消"
                type="danger"
            />
        </section>
    )
}
