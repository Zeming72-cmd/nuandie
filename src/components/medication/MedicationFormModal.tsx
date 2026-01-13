import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Medication, MedicationSchedule } from '../../stores/useMedStore';
import { Plus, Trash2, X } from 'lucide-react';
import { AlertModal } from '../common/Modal';

interface MedicationFormModalProps {
    medication: Medication | null;
    onSave: (med: Omit<Medication, 'id'>) => void;
    onClose: () => void;
}

const defaultFormData: Omit<Medication, 'id'> = {
    name: '',
    dosage: '',
    form: '片剂',
    schedules: [{ id: '1', time: '08:00', daysOfWeek: [0, 1, 2, 3, 4, 5, 6], description: '早上' }],
    mealTiming: {
        type: 'before',
        note: '饭前服用'
    },
    startDate: new Date().toISOString().split('T')[0],
    enabled: true,
    notes: ''
};

export function MedicationFormModal({ medication, onSave, onClose }: MedicationFormModalProps) {
    const [formData, setFormData] = useState<Omit<Medication, 'id'>>(defaultFormData);
    const [showValidationAlert, setShowValidationAlert] = useState(false);

    useEffect(() => {
        if (medication) {
            setFormData(medication);
        }
    }, [medication]);

    const handleSave = () => {
        if (!formData.name || !formData.dosage) {
            setShowValidationAlert(true);
            return;
        }
        onSave(formData);
    };

    const addSchedule = () => {
        setFormData({
            ...formData,
            schedules: [
                ...formData.schedules,
                { id: Date.now().toString(), time: '08:00', daysOfWeek: [0, 1, 2, 3, 4, 5, 6], description: '' }
            ]
        });
    };

    const removeSchedule = (idx: number) => {
        const newSchedules = formData.schedules.filter((_, i) => i !== idx);
        setFormData({ ...formData, schedules: newSchedules });
    };

    const updateSchedule = (idx: number, field: keyof MedicationSchedule, value: any) => {
        const newSchedules = [...formData.schedules];
        newSchedules[idx] = { ...newSchedules[idx], [field]: value };
        setFormData({ ...formData, schedules: newSchedules });
    };

    return (
        <motion.div
            className="fixed inset-0 z-[999] bg-black/50 flex items-end sm:items-center sm:justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                        {medication ? '编辑药物' : '添加药物'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Basic Info */}
                    <section className="space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
                            基本信息
                        </h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">* 药物名称</label>
                            <input
                                type="text"
                                placeholder="例如：优甲乐"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl transition-all outline-none"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">* 剂量</label>
                                <input
                                    type="text"
                                    placeholder="50μg"
                                    value={formData.dosage}
                                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                                    className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">形式</label>
                                <select
                                    value={formData.form}
                                    onChange={(e) => setFormData({ ...formData, form: e.target.value as any })}
                                    className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl transition-all outline-none appearance-none"
                                >
                                    <option value="片剂">片剂</option>
                                    <option value="胶囊">胶囊</option>
                                    <option value="液体">液体</option>
                                    <option value="注射">注射</option>
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* Schedule */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
                                服用时间
                            </h3>
                            <button
                                onClick={addSchedule}
                                className="text-sm font-bold text-blue-600 flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg active:scale-95 transition-transform"
                            >
                                <Plus size={16} /> 添加
                            </button>
                        </div>

                        <div className="space-y-3">
                            {formData.schedules.map((schedule, idx) => (
                                <div key={schedule.id} className="flex gap-3 items-center">
                                    <input
                                        type="time"
                                        value={schedule.time}
                                        onChange={(e) => updateSchedule(idx, 'time', e.target.value)}
                                        className="w-32 px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 rounded-xl font-mono text-lg transition-all outline-none"
                                    />
                                    <input
                                        type="text"
                                        placeholder="描述 (选填)"
                                        value={schedule.description}
                                        onChange={(e) => updateSchedule(idx, 'description', e.target.value)}
                                        className="flex-1 px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 rounded-xl transition-all outline-none"
                                    />
                                    {formData.schedules.length > 1 && (
                                        <button
                                            onClick={() => removeSchedule(idx)}
                                            className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-5 border border-green-100 space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <span className="text-xl">🍽️</span>
                            用餐相关
                        </h3>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">服用时机</label>
                            <div className="flex bg-white/50 p-1 rounded-xl overflow-x-auto">
                                {[
                                    { value: 'before', label: '餐前' },
                                    { value: 'with', label: '随餐' },
                                    { value: 'after', label: '餐后' },
                                    { value: 'any', label: '不限' }
                                ].map(opt => (
                                    <button
                                        key={opt.value}
                                        onClick={() => {
                                            const type = opt.value as any;
                                            let note = '';
                                            switch (type) {
                                                case 'before': note = '饭前服用'; break;
                                                case 'after': note = '饭后服用'; break;
                                                case 'with': note = '随餐服用'; break;
                                                case 'any': note = '不限'; break;
                                            }
                                            setFormData({
                                                ...formData,
                                                mealTiming: { type, note }
                                            })
                                        }}
                                        className={`flex-1 py-2 px-1 text-sm font-bold rounded-lg transition-all min-w-[60px] ${formData.mealTiming.type === opt.value
                                            ? 'bg-white text-green-600 shadow-sm'
                                            : 'text-gray-500 hover:bg-white/30'
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1.5">备注说明</label>
                            <input
                                type="text"
                                value={formData.mealTiming.note || ''}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    mealTiming: { ...formData.mealTiming, note: e.target.value }
                                })}
                                placeholder="例如: 需饭前30分钟空腹服用"
                                className="w-full px-3 py-3 bg-white border border-green-200 rounded-xl text-sm font-medium"
                            />
                        </div>
                    </section>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 pb-safe">
                        <button
                            onClick={onClose}
                            className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl active:scale-98 transition-transform"
                        >
                            取消
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 active:scale-98 transition-transform"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Validation Alert Modal */}
            <AlertModal
                isOpen={showValidationAlert}
                onClose={() => setShowValidationAlert(false)}
                title="信息不完整"
                message="请填写药物名称和剂量后再保存。"
                buttonText="好的"
                type="info"
            />
        </motion.div>
    );
}
