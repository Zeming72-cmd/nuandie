import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft, Check } from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'
import { useBodyStore } from '../stores/useBodyStore'

/* 
  Onboarding Flow:
  1. Basic Info (Name/Age/Height/Weight)
  2. Medical Context (Condition, Medication)
  3. Current Status (Last Period, Symptoms)
*/

export function Onboarding() {
    const navigate = useNavigate()
    const { setUserName, setPersonalInfo, setMedSettings } = useAppStore()
    const { addLog } = useBodyStore()

    const [step, setStep] = useState(1)

    // Form State
    const [formData, setFormData] = useState({
        // Step 1
        name: '',
        age: '',
        height: '',
        weight: '',
        gender: 'female',

        // Step 2
        primaryCondition: 'hypothyroidism', // 'hypothyroidism' | 'hashimoto' | 'subclinical'
        medName: '优甲乐',
        medTime: '07:00',
        hasAnemia: false,

        // Step 3
        lastPeriodDate: '',
        currentSymptoms: [] as string[]
    })

    const totalSteps = 3

    const updateField = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const toggleSymptom = (symptom: string) => {
        setFormData(prev => {
            const current = prev.currentSymptoms
            if (current.includes(symptom)) {
                return { ...prev, currentSymptoms: current.filter(s => s !== symptom) }
            } else {
                return { ...prev, currentSymptoms: [...current, symptom] }
            }
        })
    }

    const handleNext = async () => {
        if (step < totalSteps) {
            setStep(step + 1)
        } else {
            // FINISH
            // 1. Save to AppStore
            setUserName(formData.name || '暖蝶用户')
            setPersonalInfo({
                age: formData.age,
                height: formData.height,
                weight: formData.weight,
                gender: formData.gender,
            })
            setMedSettings(formData.medName, formData.medTime)

            // 2. Save Initial Log/Labs to BodyStore
            // Mock lab data push if they have anemia history? Or just set flags.
            // Let's create an initial log entry
            if (formData.currentSymptoms.length > 0) {
                addLog({
                    symptoms: formData.currentSymptoms,
                    mood: 'stable' // default
                })
            }

            // 3. Sync
            // await syncToCloud() // Optional, might fail if net is bad, but good to try

            navigate('/')
        }
    }

    const isStepValid = () => {
        if (step === 1) return formData.name && formData.age
        if (step === 2) return formData.medName
        if (step === 3) return true // Optional
        return true
    }

    return (
        <div className="min-h-screen bg-[#FAFBFC] relative overflow-hidden flex flex-col">
            {/* Header / Progress */}
            <div className="px-6 pt-12 pb-4 z-20">
                <div className="flex items-center justify-between mb-8">
                    {step > 1 ? (
                        <button onClick={() => setStep(step - 1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                            <ChevronLeft className="text-gray-600" />
                        </button>
                    ) : <div className="w-10" />}

                    <div className="flex gap-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-[#091A7A]' : 'w-2 bg-gray-200'}`} />
                        ))}
                    </div>
                    <div className="w-10" />
                </div>

                <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                >
                    <h1 className="text-2xl font-bold text-[#091A7A] mb-2">
                        {step === 1 && "让我们认识一下"}
                        {step === 2 && "构建您的健康档案"}
                        {step === 3 && "目前的状态如何？"}
                    </h1>
                    <p className="text-gray-500 text-sm">
                        {step === 1 && "我们需要一些基础信息来为您定制建议"}
                        {step === 2 && "了解您的病史有助于提供精准的医疗建议"}
                        {step === 3 && "记录当下的感受，开始第一次健康追踪"}
                    </p>
                </motion.div>
            </div>

            {/* Main Form Content */}
            <div className="flex-1 px-6 relative z-10 pb-[20rem] overflow-y-auto overscroll-contain">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <InputGroup label="该怎么称呼您？" value={formData.name} onChange={e => updateField('name', e.target.value)} placeholder="昵称" />
                            <div className="flex gap-4">
                                <InputGroup label="年龄" value={formData.age} onChange={e => updateField('age', e.target.value)} type="number" placeholder="25" suffix="岁" />
                                <div className="flex-1">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">性别</label>
                                    <div className="flex bg-white rounded-xl p-1 border border-gray-100">
                                        <button
                                            onClick={() => updateField('gender', 'female')}
                                            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${formData.gender === 'female' ? 'bg-pink-50 text-pink-600 shadow-sm' : 'text-gray-400'}`}
                                        >女</button>
                                        <button
                                            onClick={() => updateField('gender', 'male')}
                                            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${formData.gender === 'male' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400'}`}
                                        >男</button>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <InputGroup label="身高" value={formData.height} onChange={e => updateField('height', e.target.value)} type="number" placeholder="165" suffix="cm" />
                                <InputGroup label="体重" value={formData.weight} onChange={e => updateField('weight', e.target.value)} type="number" placeholder="55" suffix="kg" />
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            {/* Medical Context */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">确诊类别</label>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        { id: 'hypothyroidism', label: '甲状腺功能减退 (甲减)', desc: '代谢减慢，怕冷乏力' },
                                        { id: 'hashimoto', label: '桥本氏甲状腺炎', desc: '自身免疫性问题' },
                                        { id: 'subclinical', label: '亚临床甲减', desc: '轻微指标异常' }
                                    ].map(type => (
                                        <button
                                            key={type.id}
                                            onClick={() => updateField('primaryCondition', type.id)}
                                            className={`p-4 rounded-xl border-2 text-left transition-all relative ${formData.primaryCondition === type.id
                                                ? 'border-[#091A7A] bg-blue-50/50'
                                                : 'border-transparent bg-white shadow-sm hover:bg-gray-50'
                                                }`}
                                        >
                                            <div className="font-bold text-gray-900">{type.label}</div>
                                            <div className="text-xs text-gray-500 mt-1">{type.desc}</div>
                                            {formData.primaryCondition === type.id && (
                                                <div className="absolute top-4 right-4 text-[#091A7A]"><Check size={18} /></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <InputGroup label="正在服用的药物" value={formData.medName} onChange={e => updateField('medName', e.target.value)} placeholder="例如：优甲乐" />

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">通常服药时间</label>
                                <input
                                    type="time"
                                    value={formData.medTime}
                                    onChange={e => updateField('medTime', e.target.value)}
                                    className="w-full h-14 bg-white border border-gray-200 rounded-xl px-4 text-lg font-mono"
                                />
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <InputGroup
                                label="最近一次经期开始日 (选填)"
                                type="date"
                                value={formData.lastPeriodDate}
                                onChange={e => updateField('lastPeriodDate', e.target.value)}
                            />

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">最近是否有以下困扰？</label>
                                <div className="flex flex-wrap gap-3">
                                    {['容易疲劳', '怕冷', '记忆力减退', '情绪低落', '皮肤干燥', '体重增加', '脱发', '关节疼痛'].map(sym => (
                                        <button
                                            key={sym}
                                            onClick={() => toggleSymptom(sym)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${formData.currentSymptoms.includes(sym)
                                                ? 'bg-[#091A7A] text-white shadow-md'
                                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                                }`}
                                        >
                                            {sym}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                    {/* Spacer for keyboard */}
                    <div className="h-20" />
                </AnimatePresence>
            </div>

            {/* Bottom Action */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#FAFBFC] via-[#FAFBFC] to-transparent z-20">
                <button
                    onClick={handleNext}
                    disabled={!isStepValid()}
                    className={`w-full h-14 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${isStepValid()
                        ? 'bg-[#091A7A] text-white hover:scale-[1.02] active:scale-95'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {step === totalSteps ? '开启健康之旅' : '下一步'}
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    )
}

function InputGroup({ label, suffix, onChange, ...props }: { label: string; suffix?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;[key: string]: any }) {
    return (
        <div className="flex-1">
            <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>
            <div className="relative">
                <input
                    className="w-full h-14 bg-white border border-gray-200 rounded-xl px-4 text-gray-900 focus:ring-2 focus:ring-[#091A7A]/20 focus:border-[#091A7A] transition-all outline-none font-medium"
                    onFocus={(e) => {
                        setTimeout(() => {
                            e.target.scrollIntoView({ behavior: 'smooth', block: 'center' })
                        }, 300)
                    }}
                    onChange={onChange}
                    {...props}
                />
                {suffix && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">
                        {suffix}
                    </div>
                )}
            </div>
        </div>
    )
}
