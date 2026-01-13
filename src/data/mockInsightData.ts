export const thyroidTrendData = [];

// 贫血相关指标趋势数据
export const anemiaTrendData = [];

export const multiDimensionData = [];

export const cycleData = [];

// 正常值参考范围 (女性 - 基于中国主流医院参考标准)
export const referenceRanges = {
    // 甲状腺
    tsh: { min: 0.35, max: 4.94, unit: 'mIU/L', label: 'TSH' }, // 参考 Roche 试剂标准
    ft3: { min: 3.1, max: 6.8, unit: 'pmol/L', label: 'FT3' },
    ft4: { min: 9.01, max: 19.05, unit: 'pmol/L', label: 'FT4' },
    // 贫血相关
    hemoglobin: { min: 115, max: 150, unit: 'g/L', label: '血红蛋白' }, // 女性标准
    ferritin: { min: 10, max: 150, unit: 'ng/mL', label: '铁蛋白' }, // 女性经期/非经期综合参考
    b12: { min: 138, max: 652, unit: 'pmol/L', label: 'B12' }, // 约 187-883 pg/mL
    folate: { min: 3.1, max: 19.9, unit: 'ng/mL', label: '叶酸' },
    // 抗体
    tpoAb: { min: 0, max: 34, unit: 'IU/mL', label: 'TPOAb' },
    tgAb: { min: 0, max: 115, unit: 'IU/mL', label: 'TgAb' },
};

// 营养评分计算器 (基于化验值)
export function calculateNutritionScore(labs: {
    ferritin?: number;
    hemoglobin?: number;
    b12?: number;
    folate?: number;
}): number {
    let score = 100;
    let factors = 0;

    // 铁蛋白评分
    if (labs.ferritin !== undefined) {
        factors++;
        if (labs.ferritin < 10) score -= 30; // 严重缺铁
        else if (labs.ferritin < 30) score -= 15; // 轻度缺铁
        else if (labs.ferritin > 150) score -= 10; // 偏高
    }

    // 血红蛋白评分
    if (labs.hemoglobin !== undefined) {
        factors++;
        if (labs.hemoglobin < 115) score -= 30; // 贫血
        else if (labs.hemoglobin < 120) score -= 10; // 临界
    }

    // B12 评分 (pg/mL -> scale adjustment if needed, assuming input is consistent with display)
    if (labs.b12 !== undefined) {
        factors++;
        if (labs.b12 < 180) score -= 25; // 缺乏
        else if (labs.b12 < 300) score -= 10; // 偏低
    }

    // 叶酸评分
    if (labs.folate !== undefined) {
        factors++;
        if (labs.folate < 3.1) score -= 20;
        else if (labs.folate < 5) score -= 8;
    }

    // 如果没有任何数据，返回0
    if (factors === 0) return 0;

    return Math.max(0, Math.min(100, score));
}

// 甲状腺评分计算器
export function calculateThyroidScore(labs: {
    tsh?: number;
    ft3?: number;
    ft4?: number;
}): number {
    let score = 100;
    let factors = 0;

    if (labs.tsh !== undefined) {
        factors++;
        if (labs.tsh < 0.35 || labs.tsh > 4.94) score -= 30;
        else if (labs.tsh < 0.5 || labs.tsh > 4.5) score -= 10;
    }

    if (labs.ft3 !== undefined) {
        factors++;
        if (labs.ft3 < 3.1 || labs.ft3 > 6.8) score -= 25;
        else if (labs.ft3 < 3.5 || labs.ft3 > 6.0) score -= 8;
    }

    if (labs.ft4 !== undefined) {
        factors++;
        if (labs.ft4 < 9.01 || labs.ft4 > 19.05) score -= 25;
        else if (labs.ft4 < 10 || labs.ft4 > 18) score -= 8;
    }

    if (factors === 0) return 0;
    return Math.max(0, Math.min(100, score));
}
