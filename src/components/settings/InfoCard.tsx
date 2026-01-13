import { useState, useRef, useEffect } from 'react'
import { Check, Edit2, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../../stores/useAppStore'

interface InfoCardProps {
    icon: any
    label: string
    value: string
    fieldKey: string
    editable?: boolean
    type?: 'text' | 'number' | 'select' | 'email' | 'tel' | 'textarea'
    unit?: string
    options?: string[]
}

export function InfoCard({ icon: Icon, label, value, fieldKey, editable = false, type = 'text', unit, options }: InfoCardProps) {
    const [editing, setEditing] = useState(false)
    const [editValue, setEditValue] = useState(value)
    const setPersonalInfo = useAppStore(state => state.setPersonalInfo)
    const inputRef = useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(null)

    const handleSave = () => {
        setPersonalInfo({ [fieldKey]: editValue })
        setEditing(false)
    }

    // Auto-focus when editing starts
    useEffect(() => {
        if (editing && inputRef.current) {
            inputRef.current.focus()
        }
    }, [editing])

    // Update local state if prop changes
    useEffect(() => {
        setEditValue(value)
    }, [value])

    return (
        <motion.div
            layout
            className={`relative p-4 rounded-2xl border transition-all duration-300 overflow-hidden ${editing
                    ? 'bg-white border-blue-500 ring-4 ring-blue-500/10 shadow-lg z-10'
                    : 'bg-white border-gray-100 hover:border-gray-200 active:scale-[0.98]'
                }`}
            onClick={() => {
                if (editable && !editing) setEditing(true)
            }}
        >
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-full ${editing ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>
                    <Icon size={16} />
                </div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</span>
            </div>

            <div className="pl-12">
                {!editing ? (
                    <div className="flex items-center justify-between">
                        <span className={`text-lg font-bold truncate ${!value ? 'text-gray-300 italic' : 'text-gray-900'}`}>
                            {value || '未设置'} {value && unit && <span className="text-sm text-gray-400 font-normal ml-1">{unit}</span>}
                        </span>
                        {editable && (
                            <ChevronRight size={16} className="text-gray-300" />
                        )}
                    </div>
                ) : (
                    <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                        {type === 'select' ? (
                            <select
                                ref={inputRef as any}
                                value={editValue}
                                onChange={e => setEditValue(e.target.value)}
                                className="flex-1 p-2 bg-gray-50 rounded-lg text-lg font-bold text-gray-900 border-none focus:ring-0"
                                onBlur={() => setTimeout(handleSave, 100)} // Delay to allow click on save button
                            >
                                {options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                        ) : (
                            <input
                                ref={inputRef as any}
                                type={type}
                                value={editValue}
                                onChange={e => setEditValue(e.target.value)}
                                className="flex-1 min-w-0 p-2 bg-gray-50 rounded-lg text-lg font-bold text-gray-900 placeholder:text-gray-300 border-none focus:ring-0"
                                placeholder={label}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSave()
                                }}
                                onBlur={() => setTimeout(handleSave, 100)}
                            />
                        )}
                        <button
                            onClick={handleSave}
                            className="p-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 active:scale-95 transition-all"
                        >
                            <Check size={18} />
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    )
}
