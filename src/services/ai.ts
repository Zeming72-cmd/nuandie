import { useAppStore } from '../stores/useAppStore'

// ===== AI 服务 =====
// 路由策略: 前端对话用 DeepSeek / Gemini / Claude, 识图专用 Kimi

// 1. 安全校验 & 缓存
function validateImage(base64: string, mimeType: string) {
    const sizeInMB = (base64.length * 0.75) / 1024 / 1024
    if (sizeInMB > 10) throw new Error('图片不能超过10MB')
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(mimeType)) throw new Error(`不支持的图片格式: ${mimeType}`)
}

// 简单内存缓存 (1小时过期)
const requestCache = new Map<string, { content: string, timestamp: number }>()
const CACHE_TTL = 3600 * 1000

const DEEP_ANALYSIS_KEYWORDS = [
    'TSH', 'T3', 'T4', 'FT3', 'FT4', '化验', '检查', '报告',
    '分析', '解读', '诊断', '症状', '用药', '剂量', '副作用',
    '甲状腺', '桥本', '抗体', 'TPO', 'TG', '碘', '甲功'
]

const PROMPTS = {
    // 综合系统提示词
    system: `你是由内分泌专家、营养师和心理咨询师组成的专家小组。
    目标：为甲减/桥本患者提供温暖专业的建议。语气温柔，多用"亲爱的"。
    支持分析化验单（TSH/T3/T4）和食物图片。`,

    // 洞察生成提示词头
    insight: `你是一位专业的甲状腺健康顾问AI。请根据用户的化验数据生成综合健康洞察报告。`
}

// 判断是否需要深度分析
function requiresDeepAnalysis(message: string, hasImages: boolean): boolean {
    if (hasImages) return true
    return DEEP_ANALYSIS_KEYWORDS.some(kw => message.includes(kw))
}

// Gemini API 调用
async function callGemini(key: string, message: string): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                { role: 'user', parts: [{ text: PROMPTS.system }] },
                { role: 'user', parts: [{ text: message }] }
            ]
        })
    })

    if (!response.ok) {
        throw new Error(`Gemini API错误: ${response.status}`)
    }

    const data = await response.json()
    return data.candidates[0].content.parts[0].text
}

// Claude API 调用
async function callClaude(key: string, message: string): Promise<string> {
    const url = 'https://api.anthropic.com/v1/messages'

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': key,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4096,
            system: PROMPTS.system + '\n\n你正在进行专业的健康数据分析，请给出详细、专业、有依据的解读。',
            messages: [{ role: 'user', content: message }]
        })
    })

    if (!response.ok) {
        throw new Error(`Claude API错误: ${response.status}`)
    }

    const data = await response.json()
    return data.content[0].text
}

// DeepSeek API 调用
async function callDeepSeek(key: string, message: string): Promise<string> {
    const url = 'https://api.deepseek.com/chat/completions'

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${key}`
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: PROMPTS.system + '\n\n你正在进行专业的深度分析，请给出详尽、科学的建议。' },
                { role: 'user', content: message }
            ],
            stream: false
        })
    })

    if (!response.ok) {
        throw new Error(`DeepSeek API错误: ${response.status}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
}

// 主聊天函数
export async function chat(message: string, hasImages = false, context?: {
    userName?: string
    healthStatus?: string
    recentMeds?: string[]
}): Promise<{ content: string; reasoning?: string }> {
    const state = useAppStore.getState()
    const geminiKey = state.geminiKey || import.meta.env.VITE_GEMINI_KEY
    const claudeKey = state.claudeKey || import.meta.env.VITE_CLAUDE_KEY
    const deepseekKey = state.deepseekKey || import.meta.env.VITE_DEEPSEEK_KEY

    // 检查缓存
    const cacheKey = JSON.stringify({ message, hasImages, context })
    const cached = requestCache.get(cacheKey)
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        console.log('⚡️ 命中缓存')
        return { content: cached.content } // Reasoning note stored?
    }

    // 检查API密钥
    if (!geminiKey && !claudeKey && !deepseekKey) {
        return { content: '请配置有效的 API Key 以启用AI助手。' }
    }

    try {
        // 智能路由
        const needsDeepAnalysis = requiresDeepAnalysis(message, hasImages)
        let responseText = ''

        // 深度分析优先使用 DeepSeek 或 Claude
        if (needsDeepAnalysis) {
            if (deepseekKey) {
                console.log('🔬 使用 DeepSeek 进行深度分析')
                const contextHint = context ? `[Context: User=${context.userName}, Status=${context.healthStatus}]` : ''
                responseText = await callDeepSeek(deepseekKey, contextHint ? `${contextHint}\n${message}` : message)
            } else if (claudeKey) {
                console.log('🔬 使用 Claude 进行深度分析')
                responseText = await callClaude(claudeKey, message)
            } else {
                responseText = await callGemini(geminiKey!, message)
            }
        } else {
            // 常规对话
            if (deepseekKey) {
                responseText = await callDeepSeek(deepseekKey, message)
            } else if (geminiKey) {
                responseText = await callGemini(geminiKey, message)
            } else if (claudeKey) {
                responseText = await callClaude(claudeKey, message)
            } else {
                return { content: '请配置有效的 API Key。' }
            }
        }

        // 尝试解析 <think> 标签 (DeepSeek R1 风格)
        let content = responseText
        let reasoning = ''

        const thinkMatch = responseText.match(/<think>([\s\S]*?)<\/think>/)
        if (thinkMatch) {
            reasoning = thinkMatch[1].trim()
            content = responseText.replace(/<think>[\s\S]*?<\/think>/, '').trim()
        }

        // 写入缓存
        requestCache.set(cacheKey, { content, timestamp: Date.now() })

        return { content, reasoning }

    } catch (error) {
        console.error('AI调用失败:', error)
        return { content: `AI助手暂时无法响应: ${(error as Error).message}` }
    }
}

// 测试API连接
export async function testConnection(provider: 'gemini' | 'claude'): Promise<{ success: boolean; message: string }> {
    const { geminiKey, claudeKey } = useAppStore.getState()
    const key = provider === 'gemini' ? geminiKey : claudeKey

    if (!key) {
        return { success: false, message: '未配置API密钥' }
    }

    try {
        const response = provider === 'gemini'
            ? await callGemini(key, '你好')
            : await callClaude(key, '你好')

        return { success: true, message: `连接成功: ${response.substring(0, 30)}...` }
    } catch (error) {
        return { success: false, message: (error as Error).message }
    }
}

// ===== 化验单图片识别 (Kimi K2 Vision) =====

export interface LabValues {
    tsh?: number
    ft3?: number
    ft4?: number
    ferritin?: number
    hemoglobin?: number
    b12?: number
    folate?: number
    tpoAb?: number
    tgAb?: number
    mcv?: number
    mch?: number
}



const LAB_OCR_PROMPT = `你是一个专业的医学化验单识别助手。请仔细分析这张化验单图片，提取以下指标的数值。
请注意：化验单可能包含中文或英文名称，请同时匹配以下别名。
只提取"结果"列的数值。如果结果包含 "<" 或 ">" 符号，请忽略符号，只提取数字。

需要提取的指标：
1. TSH (促甲状腺激素 / Thyroid Stimulating Hormone)
2. FT3 (游离三碘甲状腺原氨酸 / Free T3)
3. FT4 (游离甲状腺素 / Free T4)
4. Ferritin (铁蛋白 / Ferr)
5. Hemoglobin (血红蛋白 / Hb / HGB)
6. Vitamin B12 (维生素B12 / Cobalamin)
7. Folate (叶酸 / Folic Acid)
8. TPOAb (甲状腺过氧化物酶抗体 / Anti-TPO)
9. TgAb (甲状腺球蛋白抗体 / Anti-Tg)
10. MCV (红细胞平均体积 / Mean Corpuscular Volume)
11. MCH (红细胞平均血红蛋白量 / Mean Corpuscular Hemoglobin)

请严格按照以下JSON格式返回结果，只返回JSON，不要有其他文字：
{
  "tsh": number | null,
  "ft3": number | null,
  "ft4": number | null,
  "ferritin": number | null,
  "hemoglobin": number | null,
  "b12": number | null,
  "folate": number | null,
  "tpoAb": number | null,
  "tgAb": number | null,
  "mcv": number | null,
  "mch": number | null,
  "confidence": "high" | "medium" | "low",
  "notes": "string"
}

注意：
- 仔细区分 FT3 和 T3，FT4 和 T4，只提取带 "F" (Free/游离) 的指标，除非只有 Total T3/T4。
- 如果数值是 "0.01" 或 "<0.01"，提取 0.01。
- 如果图片模糊或找不到对应指标，返回 null。`

/**
 * 分析化验单图片，提取化验指标 (Using Kimi K2 via Volcengine)
 * @param base64Image Base64 编码的图片数据（不含 data:image/xxx;base64, 前缀）
 * @param mimeType 图片类型，如 'image/jpeg' 或 'image/png'
 */
export async function analyzeLabImage(base64Image: string, mimeType: string = 'image/jpeg'): Promise<{
    success: boolean
    values?: LabValues
    confidence?: 'high' | 'medium' | 'low'
    notes?: string
    error?: string
}> {
    // Use doubao-seed-1-6-lite via Volcengine (supports vision)
    const apiKey = import.meta.env.VITE_DOUBAO_KEY
    if (!apiKey) return { success: false, error: '未配置 VITE_DOUBAO_KEY' }

    try {
        validateImage(base64Image, mimeType)
        console.log('🔬 调用 Doubao Seed 分析化验单...')

        const url = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'doubao-seed-1-6-lite-251015',
                max_completion_tokens: 4096,
                reasoning_effort: 'medium',
                messages: [
                    {
                        role: 'user',
                        content: [
                            {
                                type: 'image_url',
                                image_url: {
                                    url: `data:${mimeType};base64,${base64Image}`
                                }
                            },
                            {
                                type: 'text',
                                text: LAB_OCR_PROMPT
                            }
                        ]
                    }
                ]
            })
        })

        if (!response.ok) {
            const errText = await response.text()
            console.error('Doubao API 错误:', errText)
            throw new Error(`API 错误 (${response.status}): ${errText.substring(0, 150)}`)
        }

        const data = await response.json()
        const content = data.choices[0].message.content

        // Parse JSON
        let parsed: any
        try {
            parsed = JSON.parse(content)
        } catch {
            // Fallback regex
            const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/)
            if (jsonMatch) {
                parsed = JSON.parse(jsonMatch[1].trim())
            } else {
                const jsonStart = content.indexOf('{')
                const jsonEnd = content.lastIndexOf('}')
                if (jsonStart !== -1 && jsonEnd !== -1) {
                    parsed = JSON.parse(content.slice(jsonStart, jsonEnd + 1))
                } else {
                    throw new Error('无法解析返回的 JSON')
                }
            }
        }

        // Helper to clean values
        const cleanValue = (val: any): number | undefined => {
            if (typeof val === 'number') return val
            if (typeof val === 'string') {
                // Extract first valid number, ignoring < or >
                const match = val.match(/[\d.]+/)
                return match ? parseFloat(match[0]) : undefined
            }
            return undefined
        }

        return {
            success: true,
            values: {
                tsh: cleanValue(parsed.tsh),
                ft3: cleanValue(parsed.ft3),
                ft4: cleanValue(parsed.ft4),
                ferritin: cleanValue(parsed.ferritin),
                hemoglobin: cleanValue(parsed.hemoglobin),
                b12: cleanValue(parsed.b12),
                folate: cleanValue(parsed.folate),
                tpoAb: cleanValue(parsed.tpoAb),
                tgAb: cleanValue(parsed.tgAb),
                mcv: cleanValue(parsed.mcv),
                mch: cleanValue(parsed.mch),
            },
            confidence: parsed.confidence || 'medium',
            notes: parsed.notes
        }

    } catch (error) {
        console.error('化验单识别失败:', error)
        return {
            success: false,
            error: `识别失败: ${(error as Error).message}`
        }
    }
}

// ===== 综合健康洞察生成 (Doubao/DeepSeek) =====

import type { AIInsight, LabData, LabRecord } from '../stores/useBodyStore'



export async function generateComprehensiveInsight(
    currentLab: Partial<LabData>,
    labHistory: LabRecord[]
): Promise<AIInsight | null> {
    // Use Doubao for text analysis (same endpoint as lab image, but text only)
    const apiKey = import.meta.env.VITE_DOUBAO_KEY
    if (!apiKey) {
        console.error('未配置 VITE_DOUBAO_KEY')
        return null
    }

    try {
        console.log('🧠 生成综合健康洞察...')

        // Format lab data for prompt
        const currentLabStr = Object.entries(currentLab)
            .filter(([k, v]) => v !== undefined && k !== 'lastUpdated')
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ') || '暂无数据'

        const historyStr = labHistory
            .slice(-5) // Last 5 records
            .map(r => `${r.date}: TSH=${r.values.tsh || 'N/A'}, FT3=${r.values.ft3 || 'N/A'}, FT4=${r.values.ft4 || 'N/A'}`)
            .join('\n') || '暂无历史数据'

        const prompt = `${PROMPTS.insight}

【当前化验数据】
${currentLabStr}

【历史化验趋势】
${historyStr}

请严格按照以下JSON格式返回分析结果，只返回JSON，不要有其他文字：
{
  "summary": ["发现1", "发现2", "发现3"],
  "endocrine": {
    "status": "当前甲状腺功能状态描述",
    "advice": "用药或复查建议"
  },
  "nutrition": {
    "sufficient": ["充足的营养素1", "充足的营养素2"],
    "needMore": ["需要补充的营养素1", "需要补充的营养素2"],
    "recommended": ["推荐食物1", "推荐食物2", "推荐食物3"]
  },
  "lifestyle": ["生活方式建议1", "生活方式建议2", "生活方式建议3"],
  "foodTherapy": [
    {"food": "食物名称", "benefit": "对甲状腺的好处"},
    {"food": "食物名称2", "benefit": "好处2"}
  ]
}

注意：
- 根据TSH/FT3/FT4判断甲状腺功能状态
- 根据铁蛋白、B12、血红蛋白判断贫血风险
- 给出具体、可执行的建议
- 语气温暖专业`

        const url = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'doubao-seed-1-6-lite-251015',
                max_completion_tokens: 4096,
                messages: [
                    { role: 'user', content: prompt }
                ]
            })
        })

        if (!response.ok) {
            throw new Error(`API 错误: ${response.status}`)
        }

        const data = await response.json()
        const content = data.choices[0].message.content

        // Parse JSON
        let parsed: any
        try {
            parsed = JSON.parse(content)
        } catch {
            const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/)
            if (jsonMatch) {
                parsed = JSON.parse(jsonMatch[1].trim())
            } else {
                const jsonStart = content.indexOf('{')
                const jsonEnd = content.lastIndexOf('}')
                if (jsonStart !== -1 && jsonEnd !== -1) {
                    parsed = JSON.parse(content.slice(jsonStart, jsonEnd + 1))
                } else {
                    throw new Error('无法解析AI返回的JSON')
                }
            }
        }

        return {
            generatedAt: new Date().toISOString(),
            summary: parsed.summary || [],
            endocrine: parsed.endocrine || { status: '', advice: '' },
            nutrition: parsed.nutrition || { sufficient: [], needMore: [], recommended: [] },
            lifestyle: parsed.lifestyle || [],
            foodTherapy: parsed.foodTherapy || []
        }

    } catch (error) {
        console.error('生成洞察失败:', error)
        return null
    }
}
