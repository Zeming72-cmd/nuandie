import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, ChevronLeft, Clock, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMedStore, type Medication } from '../stores/useMedStore';
import { MedicationFormModal } from '../components/medication/MedicationFormModal';
import { ConfirmModal } from '../components/common/Modal';

export function MedicationSettings() {
    const navigate = useNavigate();
    const { medications, addMedication, updateMedication, deleteMedication } = useMedStore();
    const [showModal, setShowModal] = useState(false);
    const [editingMed, setEditingMed] = useState<Medication | null>(null);
    const [deletingMedId, setDeletingMedId] = useState<string | null>(null);

    const handleSave = (medData: Omit<Medication, 'id'>) => {
        if (editingMed) {
            updateMedication(editingMed.id, medData);
        } else {
            addMedication(medData);
        }
        setShowModal(false);
        setEditingMed(null);
    };

    const handleDelete = (id: string) => {
        setDeletingMedId(id);
    };

    const confirmDelete = () => {
        if (deletingMedId) {
            deleteMedication(deletingMedId);
            setDeletingMedId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            {/* Header */}
            <header className="bg-white sticky top-0 z-40 border-b border-gray-100">
                <div className="flex items-center justify-between px-4 h-14 pt-[env(safe-area-inset-top)]">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-50 rounded-full">
                        <ChevronLeft size={24} className="text-gray-700" />
                    </button>
                    <h1 className="font-bold text-gray-900">我的药物</h1>
                    <button
                        onClick={() => {
                            setEditingMed(null);
                            setShowModal(true);
                        }}
                        className="p-2 -mr-2 text-blue-600 hover:bg-blue-50 rounded-full"
                    >
                        <Plus size={24} />
                    </button>
                </div>
            </header>

            <div className="p-4 safe-pb space-y-4">
                {medications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                            <span className="text-4xl">💊</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">还没有添加药物</h3>
                        <p className="text-sm text-gray-500 max-w-xs mb-8">
                            添加您的日常用药，我们将为您提供专业的服药提醒和记录服务。
                        </p>
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
                        >
                            添加第一个药物
                        </button>
                    </div>
                ) : (
                    medications.map((med, i) => (
                        <motion.div
                            key={med.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 relative overflow-hidden group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-xl font-bold text-gray-900">{med.name}</h3>
                                        <span className="text-xs font-bold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                                            {med.form}
                                        </span>
                                    </div>
                                    <p className="text-blue-600 font-bold">{med.dosage}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setEditingMed(med);
                                            setShowModal(true);
                                        }}
                                        className="p-2 bg-gray-50 text-gray-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(med.id)}
                                        className="p-2 bg-gray-50 text-gray-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 rounded-xl p-3">
                                    <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                                        <Clock size={12} />
                                        <span className="text-xs font-medium">服用时间</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                        {med.schedules.map(s => (
                                            <span key={s.id} className="text-sm font-bold text-gray-900 bg-white px-2 py-0.5 rounded shadow-sm">
                                                {s.time}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-green-50 rounded-xl p-3">
                                    <div className="flex items-center gap-1.5 text-green-600/60 mb-1">
                                        <Utensils size={12} />
                                        <span className="text-xs font-medium">用餐要求</span>
                                    </div>
                                    <p className="text-sm font-bold text-green-700">
                                        {(() => {
                                            const map: Record<string, string> = { 'before': '餐前', 'after': '餐后', 'with': '随餐', 'any': '不限' };
                                            return `${map[med.mealTiming.type] || med.mealTiming.type}`;
                                        })()}
                                        {med.mealTiming.note && <span className="block text-xs font-normal text-green-600/80 mt-0.5">{med.mealTiming.note}</span>}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            <AnimatePresence>
                {showModal && (
                    <MedicationFormModal
                        medication={editingMed}
                        onSave={handleSave}
                        onClose={() => {
                            setShowModal(false);
                            setEditingMed(null);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={!!deletingMedId}
                onClose={() => setDeletingMedId(null)}
                onConfirm={confirmDelete}
                title="删除药物"
                message="确定要删除这个药物吗？删除后将无法恢复历史记录。"
                confirmText="确认删除"
                cancelText="取消"
                type="danger"
            />
        </div>
    );
}
