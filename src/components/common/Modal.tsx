import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, Check, Info, AlertCircle } from 'lucide-react'

interface ConfirmModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    title: string
    message: string
    confirmText?: string
    cancelText?: string
    type?: 'danger' | 'warning' | 'info'
}

export function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = '确认',
    cancelText = '取消',
    type = 'warning'
}: ConfirmModalProps) {
    const typeStyles = {
        danger: {
            iconBg: 'bg-red-50',
            iconColor: 'text-red-500',
            confirmBg: 'bg-red-500 hover:bg-red-600',
            Icon: AlertTriangle
        },
        warning: {
            iconBg: 'bg-orange-50',
            iconColor: 'text-orange-500',
            confirmBg: 'bg-orange-500 hover:bg-orange-600',
            Icon: AlertCircle
        },
        info: {
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-500',
            confirmBg: 'bg-blue-500 hover:bg-blue-600',
            Icon: Info
        }
    }

    const style = typeStyles[type]
    const IconComponent = style.Icon

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Modal */}
                    <motion.div
                        className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors z-10"
                        >
                            <X size={16} />
                        </button>

                        {/* Content */}
                        <div className="p-6 pt-8 text-center">
                            {/* Icon */}
                            <motion.div
                                className={`w-16 h-16 mx-auto mb-4 rounded-full ${style.iconBg} flex items-center justify-center`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', delay: 0.1 }}
                            >
                                <IconComponent size={28} className={style.iconColor} />
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>

                            {/* Message */}
                            <p className="text-sm text-gray-500 leading-relaxed mb-6">{message}</p>

                            {/* Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    {cancelText}
                                </button>
                                <button
                                    onClick={() => {
                                        onConfirm()
                                        onClose()
                                    }}
                                    className={`flex-1 py-3 px-4 text-white font-bold rounded-xl transition-colors ${style.confirmBg}`}
                                >
                                    {confirmText}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// Alert Modal for simple notifications
interface AlertModalProps {
    isOpen: boolean
    onClose: () => void
    title: string
    message: string
    buttonText?: string
    type?: 'success' | 'error' | 'info'
}

export function AlertModal({
    isOpen,
    onClose,
    title,
    message,
    buttonText = '好的',
    type = 'info'
}: AlertModalProps) {
    const typeStyles = {
        success: {
            iconBg: 'bg-emerald-50',
            iconColor: 'text-emerald-500',
            buttonBg: 'bg-emerald-500 hover:bg-emerald-600',
            Icon: Check
        },
        error: {
            iconBg: 'bg-red-50',
            iconColor: 'text-red-500',
            buttonBg: 'bg-red-500 hover:bg-red-600',
            Icon: AlertTriangle
        },
        info: {
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-500',
            buttonBg: 'bg-blue-500 hover:bg-blue-600',
            Icon: Info
        }
    }

    const style = typeStyles[type]
    const IconComponent = style.Icon

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        {/* Content */}
                        <div className="p-6 pt-8 text-center">
                            {/* Icon */}
                            <motion.div
                                className={`w-16 h-16 mx-auto mb-4 rounded-full ${style.iconBg} flex items-center justify-center`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', delay: 0.1 }}
                            >
                                <IconComponent size={28} className={style.iconColor} />
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>

                            {/* Message */}
                            <p className="text-sm text-gray-500 leading-relaxed mb-6">{message}</p>

                            {/* Button */}
                            <button
                                onClick={onClose}
                                className={`w-full py-3 px-4 text-white font-bold rounded-xl transition-colors ${style.buttonBg}`}
                            >
                                {buttonText}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
