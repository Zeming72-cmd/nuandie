import { useState } from 'react'
import { cn } from '../../lib/utils'

export type SkinType =
    | 'none' | 'flower' | 'crown' | 'beret' | 'headphones' | 'sprout'
    | 'duck' | 'wizard' | 'catears' | 'bow' | 'glasses' | 'viking'
    | 'chef' | 'party' | 'halo' | 'devil' | 'propeller' | 'grad'
    | 'santa' | 'bunny' | 'mushroom' | 'coffee' | 'idea' | 'ninja'
    | 'astro' | 'wreath' | 'tophat' | 'vr' | 'bandana' | 'mask' | 'egg'

interface DigitalTwinProps {
    skin?: string
    className?: string
    size?: number
    theme?: 'light' | 'dark'
    onClick?: () => void
}

export function DigitalTwin({ skin = 'none', className, size = 180, theme = 'light', onClick }: DigitalTwinProps) {
    const [expression, setExpression] = useState('')

    const triggerExpression = () => {
        // Changed to match CSS class names from mono.html (removed 'expr-' prefix)
        const exprs = ['cute', 'shy', 'happy', 'daze', 'sleepy']
        const random = exprs[Math.floor(Math.random() * exprs.length)]
        setExpression(random)
        setTimeout(() => setExpression(''), 2500)
    }

    return (
        <div
            className={cn("relative cursor-pointer select-none", className)}
            style={{ width: size, height: size }}
            onClick={() => {
                triggerExpression()
                onClick?.()
            }}
        >
            {/* Circular Background Container - matches original mono.html logic but using theme classes */}
            <div
                className={cn(
                    "w-full h-full rounded-full flex items-center justify-center transition-colors duration-300",
                    theme === 'dark' ? 'theme-dark' : 'theme-light'
                )}
            // Removed hardcoded style to allow CSS class to control background
            >
                <svg
                    viewBox="0 0 100 100"
                    className={cn("overflow-visible", expression)}
                    style={{ width: '75%', height: '75%' }}
                >
                    <g className="idle-float">
                        {/* === 配饰层 === */}
                        <g className="shift-group">

                            {skin === 'flower' && (
                                <g transform="translate(75, 15) rotate(15)">
                                    <g className="anim-sway">
                                        <path className="sk-red" d="M 0 0 Q -5 -10 0 -15 Q 5 -10 10 0 Q 15 5 5 10 Q 0 15 -5 10 Q -15 5 0 0 Z" />
                                        <circle className="sk-gold" cx="0" cy="0" r="3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'crown' && (
                                <g transform="translate(30, -15)">
                                    <g className="anim-float">
                                        <path className="sk-gold" d="M 0 15 L 10 0 L 20 15 L 30 0 L 40 15 L 40 25 L 0 25 Z" />
                                        <circle className="sk-red" cx="20" cy="20" r="2" />
                                    </g>
                                </g>
                            )}

                            {skin === 'beret' && (
                                <g transform="translate(45, -15) rotate(10)">
                                    <g className="anim-dangle">
                                        <ellipse className="sk-red" cx="0" cy="0" rx="30" ry="12" />
                                        <line stroke="#c0392b" strokeWidth="2" strokeLinecap="round" x1="0" y1="-12" x2="0" y2="-16" />
                                    </g>
                                </g>
                            )}

                            {skin === 'headphones' && (
                                <g>
                                    <g className="anim-bounce" transform="scale(1.2) translate(-8, -10)">
                                        <path fill="none" stroke="#555" strokeWidth="3" d="M 15 45 Q 15 -5 85 45" />
                                        <rect className="sk-dark" x="10" y="40" width="12" height="25" rx="4" />
                                        <rect className="sk-dark" x="78" y="40" width="12" height="25" rx="4" />
                                        <circle fill="#00f2ff" cx="16" cy="52" r="2" />
                                        <circle fill="#00f2ff" cx="84" cy="52" r="2" />
                                    </g>
                                    <g className="notes">
                                        <text x="10" y="30" fontSize="12" className="sk-note anim-note-float">♪</text>
                                        <text x="80" y="25" fontSize="12" className="sk-note anim-note-float note-delay">♫</text>
                                    </g>
                                </g>
                            )}

                            {skin === 'sprout' && (
                                <g transform="translate(50, -5)">
                                    <g className="anim-sprout-sway">
                                        <path fill="none" stroke="#2ecc71" strokeWidth="2" d="M 0 0 Q 0 -15 -10 -15" />
                                        <path className="sk-green" d="M -10 -15 Q -20 -20 -10 -25 Q 0 -20 -10 -15 Z" />
                                        <path className="sk-green" d="M 0 -10 Q 10 -15 15 -10 Q 10 -5 0 -10 Z" />
                                    </g>
                                </g>
                            )}

                            {skin === 'duck' && (
                                <g transform="translate(42, -25)">
                                    <path className="sk-gold" d="M 0 15 Q -5 5 15 5 Q 30 5 30 15 L 26 22 L 3 22 Z" />
                                    <g className="anim-flap">
                                        <ellipse className="sk-gold" cx="12" cy="14" rx="6" ry="3.5" stroke="#f39c12" strokeWidth="1" />
                                    </g>
                                    <circle className="sk-gold" cx="22" cy="2" r="10" />
                                    <path fill="#e67e22" d="M 30 -2 Q 38 -4 38 2 Q 38 6 30 4 Z" />
                                    <circle className="sk-dark" cx="24" cy="-2" r="1.5" />
                                </g>
                            )}

                            {skin === 'wizard' && (
                                <g transform="translate(50, -35) rotate(-5)">
                                    <g className="anim-float">
                                        <path className="sk-blue" d="M -25 35 L 25 35 L 0 -10 L -10 0 Z" />
                                        <ellipse className="sk-blue" cx="0" cy="35" rx="35" ry="5" />
                                        <path className="anim-glow" fill="#f1c40f" d="M 0 15 L 2 20 L 7 20 L 3 23 L 5 28 L 0 25 L -5 28 L -3 23 L -7 20 L -2 20 Z" transform="scale(0.6) translate(0, -10)" />
                                    </g>
                                </g>
                            )}

                            {skin === 'catears' && (
                                <g transform="translate(50, -15)">
                                    <g className="anim-twitch">
                                        <path className="sk-dark" d="M -30 15 L -20 -10 L -5 15 Z" stroke="none" />
                                        <path fill="var(--current-stroke)" d="M -25 10 L -20 0 L -10 10 Z" opacity="0.3" />
                                        <path className="sk-dark" d="M 30 15 L 20 -10 L 5 15 Z" stroke="none" />
                                        <path fill="var(--current-stroke)" d="M 25 10 L 20 0 L 10 10 Z" opacity="0.3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'bow' && (
                                <g transform="translate(50, 95)">
                                    <g className="anim-bounce">
                                        <path className="sk-red" d="M 0 0 L -10 -5 L -10 5 Z" />
                                        <path className="sk-red" d="M 0 0 L 10 -5 L 10 5 Z" />
                                        <circle className="sk-red" cx="0" cy="0" r="2" />
                                    </g>
                                </g>
                            )}

                            {skin === 'glasses' && (
                                <g transform="translate(0, 45)">
                                    <rect className="lens-fill" x="22" y="0" width="20" height="12" rx="2" />
                                    <rect className="lens-fill" x="58" y="0" width="20" height="12" rx="2" />
                                    <line stroke="#333" strokeWidth="2" x1="42" y1="5" x2="58" y2="5" />
                                    <path className="anim-shine" stroke="rgba(255,255,255,0.6)" strokeWidth="2" d="M 25 2 L 35 10" />
                                    <path className="anim-shine" stroke="rgba(255,255,255,0.6)" strokeWidth="2" d="M 61 2 L 71 10" />
                                </g>
                            )}

                            {skin === 'viking' && (
                                <g transform="translate(50, -5)">
                                    <g className="anim-bounce">
                                        <path className="sk-gray" d="M -30 10 Q -30 -15 0 -15 Q 30 -15 30 10" />
                                        <path className="sk-white" d="M -30 0 Q -45 -10 -40 -25" fill="none" strokeWidth="3" />
                                        <path className="sk-white" d="M 30 0 Q 45 -10 40 -25" fill="none" strokeWidth="3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'chef' && (
                                <g transform="translate(50, -35)">
                                    <g className="anim-jelly">
                                        <path className="sk-white" d="M -20 25 L -20 5 Q -25 -15 0 -15 Q 25 -15 20 5 L 20 25 Z" />
                                        <rect className="sk-white" x="-22" y="25" width="44" height="8" rx="2" />
                                    </g>
                                </g>
                            )}

                            {skin === 'party' && (
                                <g transform="translate(50, -25) rotate(5)">
                                    <g className="anim-sway">
                                        <path className="sk-pink" d="M -15 25 L 15 25 L 0 -15 Z" />
                                        <circle className="sk-gold" cx="0" cy="-15" r="4" />
                                        <circle className="sk-white" cx="0" cy="5" r="2" opacity="0.5" />
                                        <circle className="sk-white" cx="-5" cy="15" r="2" opacity="0.5" />
                                        <circle className="sk-white" cx="5" cy="20" r="2" opacity="0.5" />
                                    </g>
                                </g>
                            )}

                            {skin === 'halo' && (
                                <g className="anim-float-halo">
                                    <ellipse cx="50" cy="-25" rx="30" ry="8" fill="none" stroke="#f1c40f" strokeWidth="4" filter="drop-shadow(0 0 5px #f1c40f)" />
                                    <ellipse cx="50" cy="-25" rx="30" ry="8" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
                                </g>
                            )}

                            {skin === 'devil' && (
                                <g transform="translate(50, -5)">
                                    <g className="anim-twitch">
                                        <path fill="#c0392b" d="M -25 15 Q -40 0 -25 -15 L -15 15 Z" />
                                        <path fill="#c0392b" d="M 25 15 Q 40 0 25 -15 L 15 15 Z" />
                                    </g>
                                </g>
                            )}

                            {skin === 'propeller' && (
                                <g transform="translate(50, -20)">
                                    <rect className="sk-gold" x="-2" y="0" width="4" height="15" />
                                    <g className="anim-spin-propeller">
                                        <ellipse className="sk-blue" cx="0" cy="0" rx="35" ry="4" />
                                        <circle className="sk-red" cx="0" cy="0" r="3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'grad' && (
                                <g transform="translate(50, -15)">
                                    <path className="sk-dark" d="M 0 -10 L 35 0 L 0 10 L -35 0 Z" />
                                    <path className="sk-dark" d="M -15 0 L -15 15 Q 0 20 15 15 L 15 0" />
                                    <g className="anim-dangle" style={{ transformOrigin: "0 0" }}>
                                        <path className="sk-gold" d="M 0 0 L 25 15" strokeWidth="1.5" />
                                        <circle className="sk-gold" cx="25" cy="15" r="2" />
                                    </g>
                                </g>
                            )}

                            {skin === 'santa' && (
                                <g transform="translate(50, -25) rotate(-10)">
                                    <g className="anim-dangle">
                                        <path className="sk-red" d="M -20 25 L 20 25 Q 10 -20 -25 0" />
                                        <circle className="sk-white" cx="-25" cy="0" r="5" />
                                        <rect className="sk-white" x="-22" y="22" width="44" height="10" rx="5" />
                                    </g>
                                </g>
                            )}

                            {skin === 'bunny' && (
                                <g transform="translate(0, -5)">
                                    <g className="anim-twitch">
                                        <ellipse className="sk-white" cx="35" cy="-5" rx="6" ry="20" />
                                        <ellipse className="sk-pink" cx="35" cy="-5" rx="3" ry="12" />

                                        <g transform="rotate(15 65 15)">
                                            <ellipse className="sk-white" cx="65" cy="-5" rx="6" ry="20" />
                                            <ellipse className="sk-pink" cx="65" cy="-5" rx="3" ry="12" />
                                        </g>
                                    </g>
                                </g>
                            )}

                            {skin === 'mushroom' && (
                                <g transform="translate(50, -15)">
                                    <g className="anim-jelly">
                                        <path className="sk-red" d="M -35 15 Q 0 -25 35 15 Z" />
                                        <circle className="sk-white" cx="-15" cy="0" r="4" />
                                        <circle className="sk-white" cx="15" cy="-5" r="5" />
                                        <circle className="sk-white" cx="0" cy="8" r="3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'coffee' && (
                                <g transform="translate(50, -20)">
                                    <path className="sk-white" d="M -15 0 L -10 20 Q 0 25 10 20 L 15 0 Z" />
                                    <path className="sk-brown" d="M -15 0 Q 0 5 15 0" />
                                    <path className="anim-steam steam-1" fill="none" stroke="#ccc" strokeWidth="2" d="M -5 -5 Q -10 -15 0 -20" />
                                    <path className="anim-steam steam-2" fill="none" stroke="#ccc" strokeWidth="2" d="M 5 -5 Q 10 -15 0 -20" />
                                </g>
                            )}

                            {skin === 'idea' && (
                                <g transform="translate(50, -35)">
                                    <g className="anim-glow">
                                        <circle className="sk-gold" cx="0" cy="0" r="12" />
                                        <line stroke="#f1c40f" strokeWidth="2" x1="0" y1="-16" x2="0" y2="-22" />
                                        <line stroke="#f1c40f" strokeWidth="2" x1="-14" y1="-8" x2="-19" y2="-11" />
                                        <line stroke="#f1c40f" strokeWidth="2" x1="14" y1="-8" x2="19" y2="-11" />
                                    </g>
                                    <path className="sk-gray" d="M -5 10 L 5 10 L 3 16 L -3 16 Z" />
                                </g>
                            )}

                            {skin === 'ninja' && (
                                <g transform="translate(0, 0)">
                                    <path className="sk-blue" d="M 20 15 Q 50 10 80 15 L 80 25 Q 50 20 20 25 Z" />
                                    <rect fill="#bbb" x="40" y="16" width="20" height="8" rx="2" />
                                    <g className="anim-dangle">
                                        <path className="sk-blue" d="M 80 20 Q 90 15 95 25" fill="none" strokeWidth="3" />
                                        <path className="sk-blue" d="M 80 20 Q 90 25 95 35" fill="none" strokeWidth="3" />
                                    </g>
                                </g>
                            )}

                            {skin === 'astro' && (
                                <g className="anim-float">
                                    <circle fill="rgba(135, 206, 235, 0.3)" stroke="rgba(135, 206, 235, 0.6)" strokeWidth="2" cx="50" cy="50" r="45" />
                                    <path className="anim-shine" fill="rgba(255,255,255,0.6)" d="M 20 30 Q 30 20 40 25" />
                                </g>
                            )}

                            {skin === 'wreath' && (
                                <g transform="translate(50, 10)">
                                    <g className="anim-sway">
                                        <circle className="sk-pink" cx="-25" cy="-5" r="4" />
                                        <circle className="sk-gold" cx="-15" cy="-10" r="4" />
                                        <circle className="sk-red" cx="0" cy="-12" r="5" />
                                        <circle className="sk-blue" cx="15" cy="-10" r="4" />
                                        <circle className="sk-pink" cx="25" cy="-5" r="4" />
                                    </g>
                                </g>
                            )}

                            {skin === 'tophat' && (
                                <g transform="translate(50, -25)">
                                    <g className="anim-bounce">
                                        <rect className="sk-dark" x="-15" y="-15" width="30" height="30" />
                                        <path className="sk-dark" d="M -25 15 L 25 15" stroke="var(--sk-dark)" strokeWidth="4" />
                                        <rect className="sk-red" x="-15" y="10" width="30" height="4" />
                                    </g>
                                </g>
                            )}

                            {skin === 'vr' && (
                                <g transform="translate(50, 45)">
                                    <rect className="sk-gray" x="-30" y="0" width="60" height="20" rx="4" />
                                    <rect fill="#111" x="-25" y="2" width="50" height="16" rx="2" />
                                    <rect className="anim-shine" fill="#00f2ff" x="-25" y="8" width="50" height="2" rx="1" opacity="0.8" />
                                    <path stroke="#555" strokeWidth="3" fill="none" d="M -30 10 L -40 0" />
                                    <path stroke="#555" strokeWidth="3" fill="none" d="M 30 10 L 40 0" />
                                </g>
                            )}

                            {skin === 'bandana' && (
                                <g transform="translate(50, 10)">
                                    <path className="sk-red" d="M -35 10 Q 0 -20 35 10 L 35 0 Q 0 -30 -35 0 Z" />
                                    <circle className="sk-white" cx="-15" cy="-5" r="2" />
                                    <circle className="sk-white" cx="0" cy="-8" r="2" />
                                    <circle className="sk-white" cx="15" cy="-5" r="2" />
                                    <path className="sk-red anim-dangle" d="M 35 5 L 45 0 L 45 15 Z" style={{ transformOrigin: "35px 5px" }} />
                                </g>
                            )}

                            {skin === 'mask' && (
                                <g transform="translate(50, 45)">
                                    <g className="anim-jelly">
                                        <path className="sk-blue" d="M -25 0 Q -12 15 0 5 Q 12 15 25 0 L 25 -10 L -25 -10 Z" />
                                        <path fill="none" stroke="var(--current-stroke)" strokeWidth="2" d="M -18 -2 L -8 -2" />
                                        <path fill="none" stroke="var(--current-stroke)" strokeWidth="2" d="M 8 -2 L 18 -2" />
                                    </g>
                                    <path fill="none" stroke="#555" strokeWidth="2" d="M -25 -5 L -40 -15" />
                                    <path fill="none" stroke="#555" strokeWidth="2" d="M 25 -5 L 40 -15" />
                                </g>
                            )}

                            {skin === 'egg' && (
                                <g transform="translate(50, -10)">
                                    <g className="anim-jelly">
                                        <path className="sk-white" d="M -20 0 Q -25 10 0 10 Q 25 10 20 0 Q 15 -10 0 -10 Q -15 -10 -20 0" stroke="none" />
                                        <circle className="sk-gold" cx="2" cy="-2" r="6" stroke="none" />
                                    </g>
                                </g>
                            )}

                        </g>

                        {/* === 五官层 === */}
                        <g className="shift-group">

                            {/* 腮红 */}
                            <g className="blush-group">
                                <circle className="l-blush" cx="28" cy="55" r="4" />
                                <circle className="l-blush" cx="72" cy="55" r="4" />
                            </g>

                            {/* 鼻子 */}
                            <path className="l-nose" d="M 50 25 L 50 62 L 42 68" />

                            {/* 左眼 */}
                            <g className="eye-l-container">
                                <path className="l-stroke" d="M 22 38 Q 32 30 42 40" style={{ strokeWidth: 1.5, opacity: 0.8 }} />
                                <g className="blink-anim blink-eye-l" style={{ transformOrigin: "32px 45px" }}>
                                    <circle className="l-eye-solid" cx="32" cy="45" r="5.5" />
                                </g>
                            </g>

                            {/* 右眼 */}
                            <g className="eye-r-container">
                                <g className="blink-anim blink-eye-r" style={{ transformOrigin: "72px 48px" }}>
                                    <circle className="l-eye-hollow" cx="72" cy="48" r="6.5" />
                                    <circle className="l-pupil pupil-r" cx="72" cy="48" r="2.5" />
                                </g>
                            </g>

                            {/* 嘴巴 */}
                            <path className="l-stroke l-mouth" d="M 40 82 Q 52 86 64 82" />

                        </g>
                    </g>
                </svg>
            </div>
        </div>
    )
}
