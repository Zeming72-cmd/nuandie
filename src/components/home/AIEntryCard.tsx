import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function AIEntryCard() {
    return (
        <Link to="/advisor" className="block">
            <motion.div
                className="relative overflow-hidden rounded-[30px] p-8 min-h-[140px] flex items-center justify-between"
                style={{
                    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                    boxShadow: '0 20px 50px -15px rgba(30, 60, 114, 0.4)'
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {/* Star Field */}
                <div className="absolute inset-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

                <div className="relative z-10 max-w-[60%]">
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                        Talk to <br /> <span className="text-blue-200">Nuandie AI</span>
                    </h3>
                    <p className="text-xs text-blue-100/70 font-medium tracking-wide">
                        Always here. Always listening.
                    </p>
                </div>

                {/* The Portal Orb */}
                <div className="relative w-20 h-20">
                    <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-300 to-blue-600 blur-lg opacity-70"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.6, 0.9, 0.6]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                        className="absolute inset-2 rounded-full border-2 border-white/30"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white drop-shadow-lg">
                            <path d="M21 11.5C21.0034 12.8199 20.6951 14.1219 20.1 15.3C19.3944 16.7118 18.3098 17.8992 16.9674 18.7293C15.6251 19.5594 14.0782 19.9994 12.5 19.9994C10.9218 19.9994 9.37488 19.5594 8.03258 18.7293C6.69028 17.8992 5.60560 16.7118 4.9 15.3C4.30493 14.1219 3.99656 12.8199 4 11.5C4 11.5 4 4 12 4C20 4 20 11.5 20 11.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </motion.div>
        </Link>
    )
}
