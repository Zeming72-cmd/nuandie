import { useState } from 'react'
import { Pill, Calendar, Activity, Check, ChevronRight, Stethoscope } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'

function HealthCard({
    icon: Icon,
    title,
    value,
    meta,
    action,
    onAction,
    primary = false,
    children
}: any) {
    return (
        <div className={`relative group overflow-hidden border rounded-xl p-4 transition-all ${primary
            ? 'bg-gradient-to-br from-indigo-50 to-blue-50 border-blue-100 hover:border-blue-200'
            : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'
            }`}>
            <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${primary ? 'bg-blue-100 text-blue-600' : 'bg-gray-50 text-gray-500'
                    }`}>
                    <Icon size={16} />
                </div>
                <span className="text-xs font-medium text-gray-500">{title}</span>
            </div>

            <div className="mb-3">
                <div className="text-lg font-bold text-gray-900 leading-tight">{value}</div>
                {meta && <div className="text-[10px] text-gray-400 mt-1">{meta}</div>}
            </div>

            {children}

            <button
                onClick={onAction}
                className={`w-full mt-auto py-2 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${primary
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
            >
                {action}
                {!primary && <ChevronRight size={12} />}
            </button>
        </div>
    )
}

export function HealthManagement() {
    const navigate = useNavigate()
    const { medName, medTime, nextDoctorVisit, setNextDoctorVisit } = useAppStore()
    const { labs } = useBodyStore()
    const [remindAhead, setRemindAhead] = useState(true)
    const [tempDate, setTempDate] = useState('')

    // Popup States
    const [showCheckupModal, setShowCheckupModal] = useState(false)
    const [showreportModal, setShowReportModal] = useState(false)

    const lastCheckup = labs?.lastUpdated ? new Date(labs.lastUpdated).toLocaleDateString() : '未记录'

    // Calculate days remaining
    const daysRemaining = nextDoctorVisit
        ? Math.max(0, Math.ceil((new Date(nextDoctorVisit).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))
        : 0

    return (
        <section className="bg-white rounded-2xl p-5 mb-4 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-50 relative">
            <div className="flex items-center gap-2 mb-4 px-1">
                <Activity size={18} className="text-emerald-500" />
                <h3 className="text-sm font-bold text-gray-900">健康管理</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {/* My Meds */}
                <HealthCard
                    icon={Pill}
                    title="当前用药"
                    value={medName || '未设置'}
                    meta={medTime ? `每日 ${medTime}` : '暂无计划'}
                    action="管理药物"
                    primary={true}
                    onAction={() => navigate('/settings/medications')}
                />

                {/* Recent Checkup */}
                <HealthCard
                    icon={Stethoscope}
                    title="最近体检"
                    value={lastCheckup}
                    meta={labs?.tsh ? `TSH: ${labs.tsh}` : "暂无数据"}
                    action="查看详情"
                    onAction={() => setShowReportModal(true)}
                />
            </div>

            {/* Next Checkup - Full Width */}
            <div className="mt-3 bg-gray-50 border border-gray-100 rounded-xl p-4">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white border border-gray-100 flex items-center justify-center text-emerald-600 shadow-sm">
                            <Calendar size={18} />
                        </div>
                        <div>
                            <span className="text-xs font-medium text-gray-500 block">下次复查</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-lg font-bold text-gray-900">
                                    {nextDoctorVisit || '未设置'}
                                </span>
                                {nextDoctorVisit && (
                                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-medium">
                                        倒计时 {daysRemaining} 天
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${remindAhead ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 bg-white'}`}>
                            <input type="checkbox" checked={remindAhead} onChange={e => setRemindAhead(e.target.checked)} className="hidden" />
                            {remindAhead && <Check size={10} className="text-white" />}
                        </div>
                        <span className="text-xs text-gray-600 group-hover:text-emerald-700 transition-colors">提前7天提醒</span>
                    </label>
                    <button
                        onClick={() => {
                            setTempDate(nextDoctorVisit || '')
                            setShowCheckupModal(true)
                        }}
                        className="text-xs text-blue-600 font-medium hover:underline"
                    >
                        修改日期
                    </button>
                </div>
            </div>

            {/* --- Modals --- */}

            {/* 1. Date Picker Modal */}
            {showCheckupModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-xl animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">设置复查日期</h3>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 mb-6 text-base"
                            value={tempDate}
                            onChange={(e) => setTempDate(e.target.value)}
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
                                    setNextDoctorVisit(tempDate)
                                    setShowCheckupModal(false)
                                    useAppStore.getState().syncToCloud()
                                }}
                                className="flex-1 py-2.5 bg-emerald-500 text-white font-bold rounded-xl"
                            >
                                确认
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 2. Report Summary Modal */}
            {showreportModal && (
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
            )}
        </section>
    )
}
