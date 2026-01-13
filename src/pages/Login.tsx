import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../stores/useAppStore';
import { Loader2, ArrowLeft, Heart, User, Sparkles } from 'lucide-react';

export function Login() {
    const navigate = useNavigate();
    const { login, signup } = useAppStore();

    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            // Sync after login
            await useAppStore.getState().syncFromCloud();
            navigate('/home');
        } catch (err: any) {
            console.error(err);
            if (err.code === 202) {
                setError('用户名已被占用');
            } else if (err.code === 211) {
                setError('找不到用户');
            } else if (err.code === 210) {
                setError('用户名或密码错误');
            } else {
                setError(err.message || '操作失败，请重试');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_50%,rgba(219,234,254,0.3)_0%,transparent_50%)] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-sm relative z-10"
            >
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute -top-12 left-0 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                        <Heart className="text-white fill-white" size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                        {isLogin ? '欢迎回来' : '创建账号'}
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        {isLogin ? '登录以同步您的健康数据' : '开启您的智能健康之旅'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 ml-1">用户名</label>
                        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-1 flex items-center focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-200 transition-all">
                            <div className="w-10 flex items-center justify-center text-gray-400">
                                <User size={18} />
                            </div>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm h-10 placeholder:text-gray-400"
                                placeholder="输入用户名"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 ml-1">密码</label>
                        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-1 flex items-center focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-200 transition-all">
                            <div className="w-10 flex items-center justify-center text-gray-400">
                                <Sparkles size={18} />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm h-10 placeholder:text-gray-400"
                                placeholder="输入密码"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-xs text-center bg-red-50 py-2 rounded-xl"
                        >
                            {error}
                        </motion.div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-2xl font-bold shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        {loading && <Loader2 className="animate-spin" size={18} />}
                        {isLogin ? '登 录' : '注 册'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                        className="text-sm text-gray-500 hover:text-blue-600 transition-colors font-medium"
                    >
                        {isLogin ? '还没有账号？去注册' : '已有账号？去登录'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
