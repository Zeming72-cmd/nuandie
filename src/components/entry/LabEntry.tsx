import { useState } from 'react'
import { DataEntryLayout } from './DataEntryLayout'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'
import { Loader2, Scan, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Mock OCR Result
const MOCK_OCR_RESULT = {
    tsh: 2.5,
    ft3: 4.8,
    ft4: 15.2,
    ferritin: 45,
}

export function LabEntry() {
    const navigate = useNavigate()
    const { setLabs } = useBodyStore()

    // Steps: 'camera' -> 'scanning' -> 'confirm'
    const [step, setStep] = useState<'camera' | 'scanning' | 'confirm'>('camera')

    const startScan = () => {
        setStep('scanning')
        setTimeout(() => {
            setStep('confirm')
        }, 2000) // Mock 2s scan time
    }

    const handleSave = () => {
        setLabs(MOCK_OCR_RESULT)
        navigate('/summary')
    }

    // Step 1: Camera
    if (step === 'camera') {
        return (
            <DataEntryLayout
                title="上传化验单"
                subtitle="把单子交给我，不需要自己读懂每个数字"
                onSave={startScan}
                saveLabel="拍照 / 上传图片"
            >
                <div className="w-64 h-80 border-2 border-dashed border-gray-300 rounded-3xl flex flex-col items-center justify-center bg-gray-50 text-gray-400 relative overflow-hidden">
                    <Scan size={48} className="mb-4 opacity-50" />
                    <p className="text-sm">点击下方按钮开始</p>

                    {/* Camera Viewfinder Decors */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-gray-400 rounded-tl-lg" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-gray-400 rounded-tr-lg" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-gray-400 rounded-bl-lg" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-gray-400 rounded-br-lg" />
                </div>
            </DataEntryLayout>
        )
    }

    // Step 2: Scanning
    if (step === 'scanning') {
        return (
            <div className="fixed inset-0 bg-[#F5F4F2] z-50 flex flex-col items-center justify-center">
                <Loader2 size={48} className="animate-spin text-[var(--primary)] mb-6" />
                <h2 className="text-lg font-bold text-[var(--text-primary)]">正在识别化验单...</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-2">正在提取 TSH, FT3, FT4 等关键指标</p>
            </div>
        )
    }

    // Step 3: Confirm
    return (
        <DataEntryLayout
            title="确认识别结果"
            subtitle="不需要一次确认所有，仅作为身体图谱的事实草稿"
            onSave={handleSave}
            saveLabel="加入身体图谱"
        >
            <div className="w-full max-w-sm space-y-2">
                {/* List of identified items */}
                {Object.entries(MOCK_OCR_RESULT).map(([key, value]) => (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={key}
                        className="bg-white p-4 rounded-xl flex items-center justify-between shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <CheckCircle2 size={18} className="text-green-500" />
                            <span className="font-bold text-sm uppercase">{key}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-mono font-medium">{value}</span>
                            {/* Mock unit, simple logic */}
                            <span className="text-xs text-gray-400">
                                {key === 'tsh' ? 'mIU/L' : 'pmol/L'}
                            </span>
                        </div>
                    </motion.div>
                ))}

                <div className="text-center pt-4">
                    <p className="text-xs text-gray-400">已自动过滤无关指标</p>
                </div>
            </div>
        </DataEntryLayout>
    )
}
