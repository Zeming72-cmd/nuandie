import { ArrowRight, Bot } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DigitalTwin } from '../ui/DigitalTwin'
import { useAppStore } from '../../stores/useAppStore'

export function BigMonoCard() {
    const { avatarSkin } = useAppStore()

    return (
        <Link to="/advisor" className="block w-full h-full">
            <div className="relative w-full h-full bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[32px] p-6 shadow-xl shadow-indigo-500/20 group overflow-hidden flex flex-col justify-between text-white border border-white/10">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[50px] -mr-10 -mt-10 transition-transform duration-700 group-hover:scale-150" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/30 rounded-full blur-[40px] -ml-5 -mb-5" />

                {/* Header / Badge */}
                <div className="relative z-10 flex justify-between items-start">
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                        <Bot size={14} className="text-white" />
                        <span className="text-[10px] font-bold tracking-wide uppercase">AI Assistant</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 flex flex-col items-center text-center mt-2">
                    <div className="mb-2 group-hover:scale-110 transition-transform duration-500">
                        <DigitalTwin skin={avatarSkin} size={80} />
                    </div>

                    <h3 className="text-2xl font-bold mb-1 tracking-tight">Mono</h3>
                    <p className="text-indigo-100 text-xs font-medium max-w-[80%] leading-relaxed">
                        全天候健康咨询与陪伴
                    </p>
                </div>

                {/* Footer Action */}
                <div className="relative z-10 flex items-center justify-center mt-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-white/90 group-hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                        开始对话 <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </div>
        </Link>
    )
}
