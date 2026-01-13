import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Mail, User, Lock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../stores/useAppStore';
import { AlertModal } from '../components/common/Modal';
import logoImg from '../assets/logo.png';

export function NewLogin() {
    const navigate = useNavigate();
    const { login, signup } = useAppStore();

    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleAuthAction = async () => {
        if (isLoginMode) {
            if (!formData.email || !formData.password) return;
        } else {
            if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword || !agreedToTerms) {
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                return;
            }
        }

        setIsLoading(true);

        try {
            if (isLoginMode) {
                // Log In
                await login(formData.email, formData.password); // Using email as username for simplicity or need adaptation
                navigate('/'); // Existing users go to Home
            } else {
                // Sign Up
                await signup(formData.email, formData.password);
                // Set Display Name in Store (Store action updates state, but cloud might need update)
                // navigate to Onboarding for new users
                navigate('/onboarding');
            }
        } catch (error) {
            console.error(error);
            setErrorMessage('登录/注册失败，请检查网络或重试');
            setShowErrorModal(true);
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = isLoginMode
        ? (formData.email && formData.password)
        : (formData.fullName && formData.email && formData.password && formData.confirmPassword && formData.password === formData.confirmPassword && agreedToTerms);

    return (
        <div className="flex-1 flex flex-col relative min-h-screen bg-[#FAFBFC] overflow-hidden">
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 0.3, 0],
                            scale: [0, 1, 0],
                            x: [0, Math.random() * 200 - 100],
                            y: [0, Math.random() * 300 - 150],
                        }}
                        transition={{
                            duration: 4,
                            delay: i * 0.5,
                            repeat: Infinity,
                            repeatDelay: 2
                        }}
                        className="absolute w-8 h-8 rounded-full bg-gradient-to-r from-[#ADC8FF] to-[#091A7A] opacity-20"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            filter: 'blur(4px)'
                        }}
                    />
                ))}
            </div>

            {/* Header */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between p-6 pt-8 relative z-10"
            >
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/')}
                    className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm animate-touch min-h-[44px] min-w-[44px]"
                >
                    <ArrowLeft size={20} color="#091A7A" />
                </motion.button>

                <div className="flex-1 text-center">
                    <motion.h2
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-2xl font-bold"
                        style={{
                            background: 'linear-gradient(135deg, #091A7A 0%, #ADC8FF 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontFamily: 'Lexend, sans-serif'
                        }}
                    >
                        {isLoginMode ? '欢迎回来' : '创建账号'}
                    </motion.h2>
                    <motion.p
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-sm text-gray-500 mt-1"
                    >
                        {isLoginMode ? '登录以继续' : '加入我们，关爱健康'}
                    </motion.p>
                </div>

                <div className="w-12" />
            </motion.div>

            {/* Animated Logo */}
            <div className="flex justify-center mb-8">
                <motion.div
                    initial={{ scale: 0, rotateY: 180 }}
                    animate={{ scale: 1, rotateY: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.4,
                        type: "spring",
                        bounce: 0.4
                    }}
                    className="relative"
                >
                    {/* Glow Effect */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute inset-0 w-24 h-24 bg-pink-200/30 rounded-[24px] blur-lg"
                    />

                    {/* Main Logo Container */}
                    <div className="relative w-24 h-24 bg-white border border-gray-100 rounded-[24px] p-3 shadow-xl backdrop-blur-lg overflow-hidden">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-full h-full"
                        >
                            <img
                                src={logoImg}
                                alt="暖蝶"
                                className="w-full h-full object-contain"
                            />
                        </motion.div>
                    </div>

                    {/* Sparkle Effects */}
                    <Sparkles
                        size={16}
                        className="absolute -top-2 -right-2 text-pink-400 animate-pulse"
                    />
                </motion.div>
            </div>

            {/* Form Container */}
            <div className="flex-1 px-6 pb-8">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="space-y-5"
                >
                    {/* Full Name Input - Only for Signup */}
                    {!isLoginMode && (
                        <motion.div
                            animate={focusedField === 'fullName' ? { scale: 1.02 } : { scale: 1 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2"
                        >
                            <label className="text-sm font-medium text-[#091A7A]">姓名</label>
                            <div className="relative">
                                <motion.div
                                    animate={focusedField === 'fullName' ? { scale: 1.1, color: '#ADC8FF' } : { scale: 1, color: '#6B7280' }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10"
                                >
                                    <User size={20} />
                                </motion.div>
                                <input
                                    type="text"
                                    placeholder="请输入您的姓名"
                                    value={formData.fullName}
                                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                                    onFocus={() => setFocusedField('fullName')}
                                    onBlur={() => setFocusedField(null)}
                                    className="w-full h-14 bg-white border border-gray-200 rounded-[20px] pl-12 pr-4 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ADC8FF]/50 focus:border-[#ADC8FF]/50 animate-touch min-h-[44px] transition-all duration-200 font-sans"
                                />
                            </div>
                        </motion.div>
                    )}

                    {/* Email Input */}
                    <motion.div
                        animate={focusedField === 'email' ? { scale: 1.02 } : { scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                    >
                        <label className="text-sm font-medium text-[#091A7A]">邮箱地址</label>
                        <div className="relative">
                            <motion.div
                                animate={focusedField === 'email' ? { scale: 1.1, color: '#ADC8FF' } : { scale: 1, color: '#6B7280' }}
                                transition={{ duration: 0.2 }}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10"
                            >
                                <Mail size={20} />
                            </motion.div>
                            <input
                                type="email"
                                placeholder="请输入您的邮箱地址"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField(null)}
                                className="w-full h-14 bg-white border border-gray-200 rounded-[20px] pl-12 pr-4 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ADC8FF]/50 focus:border-[#ADC8FF]/50 animate-touch min-h-[44px] transition-all duration-200 font-sans"
                            />
                        </div>
                    </motion.div>

                    {/* Password Input */}
                    <motion.div
                        animate={focusedField === 'password' ? { scale: 1.02 } : { scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                    >
                        <label className="text-sm font-medium text-[#091A7A]">密码</label>
                        <div className="relative">
                            <motion.div
                                animate={focusedField === 'password' ? { scale: 1.1, color: '#ADC8FF' } : { scale: 1, color: '#6B7280' }}
                                transition={{ duration: 0.2 }}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10"
                            >
                                <Lock size={20} />
                            </motion.div>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="请输入您的密码"
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField(null)}
                                className="w-full h-14 bg-white border border-gray-200 rounded-[20px] pl-12 pr-12 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ADC8FF]/50 focus:border-[#ADC8FF]/50 animate-touch min-h-[44px] transition-all duration-200 font-sans"
                            />
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 animate-touch min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[12px] hover:bg-gray-100 transition-colors duration-200"
                            >
                                <motion.div
                                    animate={{ rotate: showPassword ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} color="#6B7280" />
                                    ) : (
                                        <Eye size={20} color="#6B7280" />
                                    )}
                                </motion.div>
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Confirm Password Input - Only for Signup */}
                    {!isLoginMode && (
                        <motion.div
                            animate={focusedField === 'confirmPassword' ? { scale: 1.02 } : { scale: 1 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2"
                        >
                            <label className="text-sm font-medium text-[#091A7A]">确认密码</label>
                            <div className="relative">
                                <motion.div
                                    animate={focusedField === 'confirmPassword' ? { scale: 1.1, color: '#ADC8FF' } : { scale: 1, color: '#6B7280' }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10"
                                >
                                    <Lock size={20} />
                                </motion.div>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="再次输入您的密码"
                                    value={formData.confirmPassword}
                                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                    onFocus={() => setFocusedField('confirmPassword')}
                                    onBlur={() => setFocusedField(null)}
                                    className="w-full h-14 bg-white border border-gray-200 rounded-[20px] pl-12 pr-12 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ADC8FF]/50 focus:border-[#ADC8FF]/50 animate-touch min-h-[44px] transition-all duration-200 font-sans"
                                />
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 animate-touch min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[12px] hover:bg-gray-100 transition-colors duration-200"
                                >
                                    <motion.div
                                        animate={{ rotate: showConfirmPassword ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={20} color="#6B7280" />
                                        ) : (
                                            <Eye size={20} color="#6B7280" />
                                        )}
                                    </motion.div>
                                </motion.button>
                            </div>
                        </motion.div>
                    )}

                    {/* Terms Checkbox - Only for Signup */}
                    {!isLoginMode && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="flex items-start space-x-3 mt-6 p-4 bg-blue-50/50 rounded-[16px] border border-blue-100"
                        >
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setAgreedToTerms(!agreedToTerms)}
                                className="relative flex items-center justify-center p-3 animate-touch transition-all duration-200"
                                style={{ minHeight: '44px', minWidth: '44px' }}
                            >
                                <motion.div
                                    animate={{
                                        background: agreedToTerms
                                            ? 'linear-gradient(135deg, #091A7A 0%, #4A5FC4 50%, #091A7A 100%)'
                                            : 'rgba(255, 255, 255, 0.9)',
                                        borderColor: agreedToTerms ? '#091A7A' : 'rgba(209, 213, 219, 1)',
                                        scale: agreedToTerms ? 1.05 : 1
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: [0.23, 1, 0.32, 1]
                                    }}
                                    className="w-4 h-4 border rounded-[6px] flex items-center justify-center shadow-sm relative overflow-hidden"
                                >
                                    {agreedToTerms && (
                                        <motion.svg
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{
                                                scale: 1,
                                                opacity: 1,
                                                rotate: [0, -5, 5, 0]
                                            }}
                                            width="10"
                                            height="8"
                                            viewBox="0 0 10 8"
                                            fill="none"
                                            className="relative z-10"
                                        >
                                            <path
                                                d="M1 4L3.5 6.5L9 1"
                                                stroke="white"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                fill="none"
                                            />
                                        </motion.svg>
                                    )}
                                </motion.div>
                            </motion.button>
                            <div className="flex-1 text-left py-2">
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    我同意 <span className="text-[#091A7A] font-medium">服务条款</span> 和 <span className="text-[#091A7A] font-medium">隐私政策</span>
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Action Button */}
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAuthAction}
                        disabled={!isFormValid || isLoading}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        className={`w-full h-16 rounded-[24px] font-semibold shadow-lg animate-touch min-h-[44px] mt-8 relative overflow-hidden transition-all duration-300 flex items-center justify-center ${isFormValid && !isLoading
                            ? 'bg-gradient-to-r from-[#091A7A] via-[#4A5FC4] to-[#091A7A] text-white hover:shadow-xl'
                            : 'bg-gray-200 text-gray-400'
                            }`}
                    >
                        {isFormValid && !isLoading && (
                            <motion.div
                                animate={{
                                    x: ['-120%', '120%']
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    repeatDelay: 1,
                                    ease: "easeInOut"
                                }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                            />
                        )}

                        <div className="relative z-10 flex items-center justify-center">
                            {isLoading ? (
                                <span>处理中...</span>
                            ) : (
                                <span>{isLoginMode ? '登录' : '创建账号'}</span>
                            )}
                        </div>
                    </motion.button>

                    {/* Toggle Login/Signup */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6, duration: 0.5 }}
                        className="text-center mt-8 mb-8"
                    >
                        <motion.div
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-white border border-gray-100 rounded-[16px] shadow-sm"
                            whileTap={{ scale: 0.98 }}
                        >
                            <p className="text-sm text-gray-600">
                                {isLoginMode ? "还没有账号？" : "已有账号？"}
                            </p>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsLoginMode(!isLoginMode)}
                                className="text-sm font-semibold animate-touch px-3 py-1 bg-gradient-to-r from-[#091A7A] to-[#ADC8FF] rounded-[12px] text-white shadow-sm"
                            >
                                {isLoginMode ? '注册' : '登录'}
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Error Alert Modal */}
            <AlertModal
                isOpen={showErrorModal}
                onClose={() => setShowErrorModal(false)}
                title="操作失败"
                message={errorMessage}
                buttonText="重试"
                type="error"
            />
        </div>
    );
}
