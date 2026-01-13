import { motion } from 'framer-motion'
import { useMemo } from 'react'

export interface MonoAvatarProps {
    size?: number
    state?: 'idle' | 'happy' | 'thinking' | 'sleeping'
    skin?: string
    className?: string
}

export function MonoAvatar({ size = 180, state = 'idle', skin = 'original', className = '' }: MonoAvatarProps) {

    // Determine theme colors based on skin (optional, can be expanded)
    const isDark = false; // For now default light

    return (
        <div className={`relative ${className}`} style={{ width: size, height: size }}>
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100">
                <g className="idle-float">
                    {/* === HEAD BASE === */}
                    <circle cx="50" cy="50" r="45" fill="white" stroke="#e5e7eb" strokeWidth="2" />


                    {/* === SKINS LAYER === */}
                    <g className="shift-group">

                        {/* 0. Flower */}
                        {skin === 'flower' && (
                            <g className="skin-group skin-flower">
                                <g transform="translate(75, 15) rotate(15)">
                                    <g className="anim-sway">
                                        <path className="sk-red" d="M 0 0 Q -5 -10 0 -15 Q 5 -10 10 0 Q 15 5 5 10 Q 0 15 -5 10 Q -15 5 0 0 Z" />
                                        <circle className="sk-gold" cx="0" cy="0" r="3" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 1. Crown */}
                        {skin === 'crown' && (
                            <g className="skin-group skin-crown">
                                <g transform="translate(30, -15)">
                                    <g className="anim-float">
                                        <path className="sk-gold" d="M 0 15 L 10 0 L 20 15 L 30 0 L 40 15 L 40 25 L 0 25 Z" />
                                        <circle className="sk-red" cx="20" cy="20" r="2" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 2. Beret */}
                        {skin === 'beret' && (
                            <g className="skin-group skin-beret">
                                <g transform="translate(45, -15) rotate(10)">
                                    <g className="anim-dangle">
                                        <ellipse className="sk-red" cx="0" cy="0" rx="30" ry="12" />
                                        <line stroke="#c0392b" strokeWidth="2" strokeLinecap="round" x1="0" y1="-12" x2="0" y2="-16" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 3. Headphones */}
                        {skin === 'headphones' && (
                            <g className="skin-group skin-headphones">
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

                        {/* 4. Sprout */}
                        {skin === 'sprout' && (
                            <g className="skin-group skin-sprout">
                                <g transform="translate(50, -5)">
                                    <g className="anim-sprout-sway">
                                        <path fill="none" stroke="#2ecc71" strokeWidth="2" d="M 0 0 Q 0 -15 -10 -15" />
                                        <path className="sk-green" d="M -10 -15 Q -20 -20 -10 -25 Q 0 -20 -10 -15 Z" />
                                        <path className="sk-green" d="M 0 -10 Q 10 -15 15 -10 Q 10 -5 0 -10 Z" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 5. Duck */}
                        {skin === 'duck' && (
                            <g className="skin-group skin-duck">
                                <g transform="translate(42, -25)">
                                    <path className="sk-gold" d="M 0 15 Q -5 5 15 5 Q 30 5 30 15 L 26 22 L 3 22 Z" />
                                    <g className="anim-flap">
                                        <ellipse className="sk-gold" cx="12" cy="14" rx="6" ry="3.5" stroke="#f39c12" strokeWidth="1" />
                                    </g>
                                    <circle className="sk-gold" cx="22" cy="2" r="10" />
                                    <path fill="#e67e22" d="M 30 -2 Q 38 -4 38 2 Q 38 6 30 4 Z" />
                                    <circle className="sk-dark" cx="24" cy="-2" r="1.5" />
                                </g>
                            </g>
                        )}

                        {/* 6. Wizard */}
                        {skin === 'wizard' && (
                            <g className="skin-group skin-wizard">
                                <g transform="translate(50, -35) rotate(-5)">
                                    <g className="anim-float">
                                        <path className="sk-blue" d="M -25 35 L 25 35 L 0 -10 L -10 0 Z" />
                                        <ellipse className="sk-blue" cx="0" cy="35" rx="35" ry="5" />
                                        <path className="anim-glow" fill="#f1c40f" d="M 0 15 L 2 20 L 7 20 L 3 23 L 5 28 L 0 25 L -5 28 L -3 23 L -7 20 L -2 20 Z" transform="scale(0.6) translate(0, -10)" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 7. Cat Ears */}
                        {skin === 'catears' && (
                            <g className="skin-group skin-catears">
                                <g transform="translate(50, -15)">
                                    <g className="anim-twitch">
                                        {/* Left */}
                                        <path className="sk-dark" d="M -30 15 L -20 -10 L -5 15 Z" stroke="none" />
                                        <path fill="var(--current-stroke)" d="M -25 10 L -20 0 L -10 10 Z" opacity="0.3" />
                                        {/* Right */}
                                        <path className="sk-dark" d="M 30 15 L 20 -10 L 5 15 Z" stroke="none" />
                                        <path fill="var(--current-stroke)" d="M 25 10 L 20 0 L 10 10 Z" opacity="0.3" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 8. Bow */}
                        {skin === 'bow' && (
                            <g className="skin-group skin-bow">
                                <g transform="translate(50, 95)">
                                    <g className="anim-bounce">
                                        <path className="sk-red" d="M 0 0 L -10 -5 L -10 5 Z" />
                                        <path className="sk-red" d="M 0 0 L 10 -5 L 10 5 Z" />
                                        <circle className="sk-red" cx="0" cy="0" r="2" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 9. Tea/Coffee */}
                        {skin === 'coffee' && (
                            <g className="skin-group skin-coffee">
                                <g transform="translate(50, -20)">
                                    <path className="sk-white" d="M -15 0 L -10 20 Q 0 25 10 20 L 15 0 Z" />
                                    <path className="sk-brown" d="M -15 0 Q 0 5 15 0" />
                                    <path className="anim-steam steam-1" fill="none" stroke="#ccc" strokeWidth="2" d="M -5 -5 Q -10 -15 0 -20" />
                                    <path className="anim-steam steam-2" fill="none" stroke="#ccc" strokeWidth="2" d="M 5 -5 Q 10 -15 0 -20" />
                                </g>
                            </g>
                        )}

                        {/* 10. Propeller */}
                        {skin === 'propeller' && (
                            <g className="skin-group skin-propeller">
                                <g transform="translate(50, -20)">
                                    <rect className="sk-gold" x="-2" y="0" width="4" height="15" />
                                    <g className="anim-spin-propeller">
                                        <ellipse className="sk-blue" cx="0" cy="0" rx="35" ry="4" />
                                        <circle className="sk-red" cx="0" cy="0" r="3" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 11. Party Hat */}
                        {skin === 'party' && (
                            <g className="skin-group skin-party">
                                <g transform="translate(50, -25) rotate(5)">
                                    <g className="anim-sway">
                                        <path className="sk-pink" d="M -15 25 L 15 25 L 0 -15 Z" />
                                        <circle className="sk-gold" cx="0" cy="-15" r="4" />
                                        <circle className="sk-white" cx="0" cy="5" r="2" opacity="0.5" />
                                        <circle className="sk-white" cx="-5" cy="15" r="2" opacity="0.5" />
                                        <circle className="sk-white" cx="5" cy="20" r="2" opacity="0.5" />
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* 12. Glasses */}
                        {skin === 'glasses' && (
                            <g className="skin-group skin-glasses">
                                <g transform="translate(0, 45)">
                                    <rect className="lens-fill" x="22" y="0" width="20" height="12" rx="2" />
                                    <rect className="lens-fill" x="58" y="0" width="20" height="12" rx="2" />
                                    <line stroke="#333" strokeWidth="2" x1="42" y1="5" x2="58" y2="5" />
                                    <path className="anim-shine" stroke="rgba(255,255,255,0.6)" strokeWidth="2" d="M 25 2 L 35 10" />
                                    <path className="anim-shine" stroke="rgba(255,255,255,0.6)" strokeWidth="2" d="M 61 2 L 71 10" />
                                </g>
                            </g>
                        )}

                    </g>

                    {/* === FACE LAYER === */}
                    <g className="shift-group">

                        {/* Blush */}
                        <g className="blush-group" style={{ opacity: 0 }}>
                            <circle className="l-blush" cx="28" cy="55" r="4" />
                            <circle className="l-blush" cx="72" cy="55" r="4" />
                        </g>

                        {/* Nose */}
                        <path className="l-nose" d="M 50 25 L 50 62 L 42 68" />

                        {/* Left Eye */}
                        <g className="eye-l-container">
                            <path className="l-stroke" d="M 22 38 Q 32 30 42 40" style={{ strokeWidth: 1.5, opacity: 0.8 }} />
                            <g className="blink-anim blink-eye-l" style={{ transformOrigin: '32px 45px' }}>
                                <circle className="l-eye-solid" cx="32" cy="45" r="5.5" />
                            </g>
                        </g>

                        {/* Right Eye */}
                        <g className="eye-r-container">
                            <g className="blink-anim blink-eye-r" style={{ transformOrigin: '72px 48px' }}>
                                <circle className="l-eye-hollow" cx="72" cy="48" r="6.5" />
                                <circle className="l-pupil pupil-r" cx="72" cy="48" r="2.5" />
                            </g>
                        </g>

                        {/* Mouth */}
                        <path className="l-stroke l-mouth" d={
                            state === 'happy' ? "M 38 80 Q 52 95 66 80" :
                                state === 'thinking' ? "M 46 80 Q 52 88 58 80 Q 52 72 46 80" :
                                    "M 40 82 Q 52 86 64 82"
                        } />

                    </g>
                </g>
            </svg>
        </div>
    )
}
