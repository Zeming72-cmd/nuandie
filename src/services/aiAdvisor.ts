import type { AdvisorContext, ChatRichContent } from '../types/advisor';
import { chat } from './ai';

// 构建系统提示
function buildSystemPrompt(context: AdvisorContext): string {
    const currentDate = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });

    const labStr = context.latestLabResults
        ? `TSH: ${context.latestLabResults.tsh || 'N/A'}, FT3: ${context.latestLabResults.ft3 || 'N/A'}, FT4: ${context.latestLabResults.ft4 || 'N/A'}`
        : '暂无化验数据';

    const medsStr = context.medications.map(m => `${m.name} ${m.dosage}`).join(', ') || '无';

    return `
你是一名专业的甲状腺健康AI助手“Mono”。
你不仅拥有深厚的医学知识（特别是甲状腺、内分泌领域），还是一位温暖、共情、充满智慧的生活教练。
你的形象是一个温暖的数字生命，像大白一样可靠，又像朋友一样亲切。

当前日期：${currentDate}

【用户画像】
- 用户名: ${context.userName}
- 健康评分: ${context.healthScore}
- 最近化验: ${labStr} (日期: ${context.latestLabResults?.date || 'N/A'})
- 当前用药: ${medsStr}
- 历史心情: ${context.moodRecords.slice(-3).map(r => r.mood).join(', ')}

【核心能力】
1. 分析化验单趋势，解释指标含义。
2. 根据用户的症状（如疲劳、体重增加）提供生活方式建议。
3. 识别情绪波动，提供心理支持。
4. 如果用户提供了新的化验数据或记录了心情/经期，你需要提取这些数据以便同步。

【数据记录原则】
1. **默认时间**：如果用户未说明具体日期，**默认就是今天（${currentDate}）**。不要询问日期！只有当用户明确提到“前几天”这种模糊时间才需要确认。
2. **缺失细节**：如果用户只说了“记心情”但没说具体内容，请温柔询问细节（“今天发生了什么开心的事吗？”）。不要编造内容。

【输出格式】
只有当用户提供了明确的数据（如“我今天很开心”、“TSH是3.5”、“来姨妈了”）时，才生成JSON数据块。JSON中的date字段请使用 YYYY-MM-DD 格式。
如果用户正在提供新的数据，请在回答的最后附加一个JSON代码块，格式如下：
\`\`\`json
{
  "action": {
    "type": "mood" | "lab_result" | "period",
    "data": { ... }
  }
}
\`\`\`

Action data 格式示例：
1. **Mood (心情/症状)**: { "date": "2026-01-05", "mood": "happy" | "stable" | "anxious" | "low", "symptoms": ["fatigue", "headache"], "notes": "备注" }
2. **Period (经期)**: { "date": "2026-01-05", "flow": "light" | "medium" | "heavy", "symptoms": ["cramps"], "notes": "来了" }
3. **Lab (化验单)**: { "tsh": 2.5, "ft3": 4.0, ... }

【语气风格】
温暖、共情、专业但平易近人。多用“亲爱的”、“抱抱”等支持性语言，但建议必须科学严谨。
`;
}

export async function callAIAdvisor(
    userMessage: string,
    context: AdvisorContext
): Promise<{
    content: string;
    reasoning?: string;
    richContent?: ChatRichContent;
    dataAction?: any;
}> {
    const systemPrompt = buildSystemPrompt(context);
    const fullMessage = `${systemPrompt}\n\n用户消息：${userMessage}`;

    try {
        const response = await chat(fullMessage, false);
        // chat 函数内部会去 store 取 key。

        let content = response.content;
        let dataAction = undefined;

        // 解析 JSON Action
        const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/);
        if (jsonMatch) {
            try {
                const parsed = JSON.parse(jsonMatch[1]);
                if (parsed.action) {
                    dataAction = parsed.action;
                }
                // 移除 JSON 块，只保留自然语言
                content = content.replace(/```json[\s\S]*?```/, '').trim();
            } catch (e) {
                console.error('AI JSON解析失败', e);
            }
        }

        return {
            content,
            reasoning: response.reasoning,
            dataAction,
        };
    } catch (error) {
        console.error('Advisor API Error:', error);
        return {
            content: "抱歉，我现在连接不上大脑，请稍后再试。Orz",
        };
    }
}
