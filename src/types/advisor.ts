export interface AdvisorContext {
    userName: string;
    latestLabResults?: {
        TSH?: number;
        FT3?: number;
        FT4?: number;
        date: string;
        [key: string]: any;
    };
    labHistory: Array<{
        date: string;
        values: any;
    }>;
    moodRecords: Array<{
        date: string;
        mood: string;
        symptoms?: string[];
    }>;
    medications: Array<{
        name: string;
        dosage: string;
        schedules: any[];
    }>;
    healthScore: number;
    mainConcerns: string[];
}

export interface ChatRichContent {
    type: 'card' | 'chart' | 'table' | 'code' | 'list';
    title?: string;
    content: any;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    reasoning?: string;
    imageUrl?: string;
    timestamp: string;
    richContent?: ChatRichContent;
    dataAction?: {
        type: 'lab_result' | 'mood' | 'symptom' | 'medication';
        data: any;
    };
}

export interface ChatSession {
    id: string;
    title: string;
    createdAt: string;
    messages: ChatMessage[];
    context: AdvisorContext;
    isActive: boolean;
}
