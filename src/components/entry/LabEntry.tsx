import React, { useState, useRef } from 'react'
import { DataEntryLayout } from './DataEntryLayout'
import { useBodyStore } from '../../stores/useBodyStore'
import { useNavigate } from 'react-router-dom'
import { Loader2, Camera, Upload, AlertCircle, Edit2, Sparkles, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { analyzeLabImage, type LabValues, generateComprehensiveInsight } from '../../services/ai'

// 指标单位映射
const UNIT_MAP: Record<string, string> = {
    tsh: 'mIU/L',
    ft3: 'pmol/L',
    ft4: 'pmol/L',
    ferritin: 'ng/mL',
    hemoglobin: 'g/L',
    b12: 'pg/mL',
    folate: 'ng/mL',
    tpoAb: 'IU/mL',
    tgAb: 'IU/mL',
    mcv: 'fL',
    mch: 'pg',
}

// 指标中文名
const LABEL_MAP: Record<string, string> = {
    tsh: 'TSH 促甲状腺激素',
    ft3: 'FT3 游离三碘甲状腺原氨酸',
    ft4: 'FT4 游离甲状腺素',
    ferritin: '铁蛋白',
    hemoglobin: '血红蛋白',
    b12: '维生素 B12',
    folate: '叶酸',
    tpoAb: 'TPOAb 抗体',
    tgAb: 'TgAb 抗体',
    mcv: 'MCV 红细胞平均体积',
    mch: 'MCH 平均红细胞血红蛋白',
}

export function LabEntry() {
    const navigate = useNavigate()
    const { setLabs, addLabHistory, labHistory, setAIInsight, setGeneratingInsight } = useBodyStore()
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Mode: 'scan' | 'manual'
    const [mode, setMode] = useState<'scan' | 'manual'>('scan')
    // Steps: 'upload' -> 'scanning' -> 'confirm' (edit) -> 'generating' -> 'error'
    const [step, setStep] = useState<'upload' | 'scanning' | 'confirm' | 'generating' | 'error'>('upload')

    // Data State
    const [formData, setFormData] = useState<LabValues>({})
    const [confidence, setConfidence] = useState<string>('')
    const [notes, setNotes] = useState<string>('')
    const [errorMsg, setErrorMsg] = useState<string>('')
    // Editing State for Scan Result
    const [isEditing, setIsEditing] = useState(false)

    // Initialize Manual Mode
    React.useEffect(() => {
        if (mode === 'manual' && step === 'upload') {
            setStep('confirm')
            setIsEditing(true)
            // Pre-fill with empty or existing? Keep empty.
        }
    }, [mode, step])

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setStep('scanning')

        // Compress Image Logic
        const compressImage = (file: File): Promise<{ base64: string, mime: string }> => {
            return new Promise((resolve, reject) => {
                const img = new Image()
                img.src = URL.createObjectURL(file)
                img.onload = () => {
                    const canvas = document.createElement('canvas')
                    let width = img.width
                    let height = img.height
                    const maxDim = 1024

                    if (width > maxDim || height > maxDim) {
                        if (width > height) {
                            height = Math.round((height * maxDim) / width)
                            width = maxDim
                        } else {
                            width = Math.round((width * maxDim) / height)
                            height = maxDim
                        }
                    }

                    canvas.width = width
                    canvas.height = height
                    const ctx = canvas.getContext('2d')
                    ctx?.drawImage(img, 0, 0, width, height)

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
                    const base64 = dataUrl.split(',')[1]
                    resolve({ base64, mime: 'image/jpeg' })
                }
                img.onerror = reject
            })
        }

        try {
            const { base64, mime } = await compressImage(file)
            const result = await analyzeLabImage(base64, mime)

            if (result.success && result.values) {
                setFormData(result.values)
                setConfidence(result.confidence || 'medium')
                setNotes(result.notes || '')
                setStep('confirm')
                setIsEditing(false) // Review first, then click edit if needed
            } else {
                setErrorMsg(result.error || '识别失败，请重试')
                setStep('error')
            }
        } catch (error) {
            console.error(error)
            setErrorMsg('图片处理失败')
            setStep('error')
        }
    }

    const handleSave = async () => {
        // 1. Save Lab Data
        setLabs(formData)
        // 2. Add to History
        addLabHistory({
            date: new Date().toISOString().split('T')[0],
            values: formData
        })

        // 3. Trigger AI Insight Generation
        setStep('generating')
        setGeneratingInsight(true)

        try {
            const insight = await generateComprehensiveInsight(
                formData,
                labHistory // Pass history for trend analysis
            )

            if (insight) {
                setAIInsight(insight)
            }
        } catch (e) {
            console.error('Insight generation failed', e)
        } finally {
            setGeneratingInsight(false)
            navigate('/') // Go back to home (where insight is shown)
        }
    }

    const handleRetry = () => {
        setStep('upload')
        setFormData({})
        setErrorMsg('')
        setMode('scan') // Reset to scan default
    }

    // Render Logic

    // Step 1: Upload (Scan Mode)
    if (step === 'upload' && mode === 'scan') {
        return (
            <DataEntryLayout
                title="上传化验单"
                subtitle="拍照识别 TSH / FT3 / FT4 等指标"
                onSave={() => fileInputRef.current?.click()}
                saveLabel="选择图片"
                showBack
                onBack={() => navigate(-1)}
            >
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                />

                {/* Mode Toggle */}
                <div className="flex justify-center mb-6">
                    <div className="bg-gray-100 p-1 rounded-xl flex gap-1">
                        <button
                            className="px-4 py-2 rounded-lg bg-white shadow-sm text-sm font-bold text-gray-900"
                        >
                            <Camera size={16} className="inline mr-1" /> 拍照识别
                        </button>
                        <button
                            onClick={() => setMode('manual')}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-white/50"
                        >
                            <Edit2 size={16} className="inline mr-1" /> 手动输入
                        </button>
                    </div>
                </div>

                <div className="w-full h-64 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center gap-4 bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                        <Upload size={28} />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-bold text-gray-700">点击上传或拍照</p>
                        <p className="text-xs text-gray-400 mt-1">支持 jpg, png 格式</p>
                    </div>
                </div>
            </DataEntryLayout>
        )
    }

    // Step 2: Scanning
    if (step === 'scanning') {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                    <Loader2 size={40} className="text-blue-500" />
                </motion.div>
                <div className="mt-6 flex flex-col items-center gap-2">
                    <p className="font-bold text-lg text-gray-800">AI 正在分析...</p>
                    <div className="flex gap-1">
                        {['扫描数据', '核对指标', '生成报告'].map((item, i) => (
                            <motion.span
                                key={item}
                                className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                            >
                                {item}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    // Step 3: Generating Insight
    if (step === 'generating') {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-200 mb-6"
                >
                    <Sparkles size={32} className="text-white" />
                </motion.div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">正在生成健康洞察...</h2>
                <p className="text-sm text-gray-500">AI 专家组正在分析您的数据</p>
            </div>
        )
    }

    // Step 4: Error
    if (step === 'error') {
        return (
            <DataEntryLayout
                title="识别失败"
                subtitle="请检查图片清晰度或重新拍摄"
                onSave={handleRetry}
                saveLabel="重新上传"
            >
                <div className="flex flex-col items-center py-8">
                    <AlertCircle size={64} className="text-red-400 mb-4" />
                    <p className="text-sm text-gray-600 text-center max-w-xs">{errorMsg}</p>
                </div>
            </DataEntryLayout>
        )
    }

    // Step 5: Confirm / Edit (Manual Input enters here directly)
    const displayFields = ['tsh', 'ft3', 'ft4', 'tpoAb', 'tgAb', 'ferritin', 'b12', 'hemoglobin', 'mcv', 'mch'] // Order matters

    return (
        <DataEntryLayout
            title={mode === 'manual' ? "手动录入" : "核对数据"}
            subtitle={mode === 'manual' ? "请参考化验单填写" : "请确认识别结果，点击修改"}
            onSave={handleSave}
            saveLabel="生成诊断报告"
            showBack
            onBack={() => {
                if (mode === 'manual') setMode('scan')
                handleRetry()
            }}
        >
            {/* Mode Toggle for Manual */}
            {mode === 'manual' && (
                <div className="flex justify-center mb-6">
                    <div className="bg-gray-100 p-1 rounded-xl flex gap-1">
                        <button
                            onClick={() => { setMode('scan'); setStep('upload'); }}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-white/50"
                        >
                            <Camera size={16} className="inline mr-1" /> 拍照识别
                        </button>
                        <button
                            className="px-4 py-2 rounded-lg bg-white shadow-sm text-sm font-bold text-gray-900"
                        >
                            <Edit2 size={16} className="inline mr-1" /> 手动输入
                        </button>
                    </div>
                </div>
            )}

            <div className="space-y-3 pb-8">
                {displayFields.map((key) => {
                    const val = formData[key as keyof LabValues]

                    // Logic: 
                    // 1. Manual Mode: Show ALL fields as inputs
                    // 2. Scan Mode + Confirm: Show ONLY recognized fields as text, UNLESS isEditing=true then show active inputs

                    if (mode === 'scan' && !isEditing && val === undefined) return null

                    return (
                        <div key={key} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm font-bold text-gray-700">
                                    {LABEL_MAP[key] || key}
                                </label>
                                <span className="text-xs text-gray-400">{UNIT_MAP[key]}</span>
                            </div>

                            {isEditing || mode === 'manual' ? (
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-lg font-mono font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
                                    placeholder="-"
                                    value={val || ''}
                                    onChange={(e) => setFormData({ ...formData, [key]: parseFloat(e.target.value) })}
                                />
                            ) : (
                                <div className="flex items-center justify-between" onClick={() => setIsEditing(true)}>
                                    <span className="text-xl font-mono font-bold text-gray-900">
                                        {val}
                                    </span>
                                    <div className="flex items-center gap-2 text-blue-600 text-xs">
                                        <Edit2 size={12} />
                                        <span>修改</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}

                {/* Edit Button for Scan Result */}
                {!isEditing && mode === 'scan' && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="w-full py-3 text-center text-sm font-bold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors mt-4"
                    >
                        补充 / 修改数据
                    </button>
                )}
            </div>
        </DataEntryLayout>
    )
}
