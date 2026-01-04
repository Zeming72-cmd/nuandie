import { useAppStore } from '../stores/useAppStore'

// ===== AI 服务 =====
// 路由策略: 前端对话用 Gemini Pro, 深度分析用 Claude

const DEEP_ANALYSIS_KEYWORDS = [
    'TSH', 'T3', 'T4', 'FT3', 'FT4', '化验', '检查', '报告',
    '分析', '解读', '诊断', '症状', '用药', '剂量', '副作用',
    '甲状腺', '桥本', '抗体', 'TPO', 'TG', '碘', '甲功'
]

const SYSTEM_PROMPT = `你是由内分泌专家、营养师和心理咨询师组成的专家小组。
目标：为甲减/桥本患者提供温暖专业的建议。语气温柔，多用"亲爱的"。
支持分析化验单（TSH/T3/T4）和食物图片。`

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
                { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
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
            system: SYSTEM_PROMPT + '\n\n你正在进行专业的健康数据分析，请给出详细、专业、有依据的解读。',
            messages: [{ role: 'user', content: message }]
        })
    })

    if (!response.ok) {
        throw new Error(`Claude API错误: ${response.status}`)
    }

    const data = await response.json()
    return data.content[0].text
}

// DeepSeek API 调用 (兼容 OpenAI 格式)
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
                { role: 'system', content: SYSTEM_PROMPT + '\n\n你正在进行专业的深度分析，请给出详尽、科学的建议。' },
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
                // 为了简单起见，我们把 context 拼在 message 前面作为 "Context Hint"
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
