// ===== 食物数据库 =====

export interface Food {
    id: string
    name: string
    category: string
    emoji: string
    hashimotoSafe: boolean
    benefits: string[]
    warning?: string
    servingSize: string
    nutrients: {
        [key: string]: number | string
    }
}

export interface FoodCategory {
    id: string
    name: string
    icon: string
    color: string
}

export const FOOD_CATEGORIES: FoodCategory[] = [
    { id: 'all', name: '全部', icon: 'LayoutGrid', color: '#8B5CF6' },
    { id: 'protein', name: '蛋白质', icon: 'Beef', color: '#EF4444' },
    { id: 'seafood', name: '海鲜', icon: 'Fish', color: '#06B6D4' },
    { id: 'vegetables', name: '蔬菜', icon: 'Carrot', color: '#22C55E' },
    { id: 'fruits', name: '水果', icon: 'Apple', color: '#F59E0B' },
    { id: 'nuts', name: '坚果', icon: 'Nut', color: '#A16207' },
    { id: 'grains', name: '谷物', icon: 'Wheat', color: '#D97706' },
    { id: 'dairy', name: '乳制品', icon: 'Milk', color: '#FBBF24' },
]

export const FOODS: Food[] = [
    // 蛋白质
    {
        id: 'salmon',
        name: '三文鱼',
        category: 'seafood',
        emoji: '', // Deprecated
        hashimotoSafe: true,
        benefits: ['富含Omega-3', '优质蛋白', '含硒'],
        servingSize: '100g/次',
        nutrients: { protein: 20, omega3: 2.3, selenium: 36 }
    },
    {
        id: 'chicken',
        name: '鸡胸肉',
        category: 'protein',
        emoji: '🍗',
        hashimotoSafe: true,
        benefits: ['低脂高蛋白', '易消化', '富含B族'],
        servingSize: '100g/次',
        nutrients: { protein: 31, fat: 3.6 }
    },
    {
        id: 'eggs',
        name: '鸡蛋',
        category: 'protein',
        emoji: '🥚',
        hashimotoSafe: true,
        benefits: ['完全蛋白', '含硒', '卵磷脂'],
        servingSize: '1-2个/天',
        nutrients: { protein: 13, selenium: 30 }
    },
    {
        id: 'beef',
        name: '牛肉',
        category: 'protein',
        emoji: '🥩',
        hashimotoSafe: true,
        benefits: ['补铁', '高蛋白', '锌含量高'],
        servingSize: '100g/次',
        nutrients: { protein: 26, iron: 2.6, zinc: 4.8 }
    },
    {
        id: 'tofu',
        name: '豆腐',
        category: 'protein',
        emoji: '🧊',
        hashimotoSafe: false,
        benefits: ['植物蛋白', '钙质丰富', '低热量'],
        warning: '大豆制品，需与药物间隔4小时',
        servingSize: '50-100g/次',
        nutrients: { protein: 8, calcium: 350 }
    },

    // 蔬菜
    {
        id: 'spinach',
        name: '菠菜',
        category: 'vegetables',
        emoji: '🥬',
        hashimotoSafe: true,
        benefits: ['补铁', '叶酸', '维C助吸收'],
        servingSize: '100g/次',
        nutrients: { iron: 2.7, vitaminC: 28 }
    },
    {
        id: 'broccoli',
        name: '西兰花',
        category: 'vegetables',
        emoji: '🥦',
        hashimotoSafe: false,
        benefits: ['营养丰富', '抗氧化', '膳食纤维'],
        warning: '十字花科，需煮熟且限量',
        servingSize: '少量，50-80g/次',
        nutrients: { vitaminC: 89, fiber: 2.6 }
    },
    {
        id: 'sweet_potato',
        name: '红薯',
        category: 'vegetables',
        emoji: '🍠',
        hashimotoSafe: true,
        benefits: ['膳食纤维', '维生素A', '低GI'],
        servingSize: '1个中等/次',
        nutrients: { fiber: 3, vitaminA: 14187 }
    },
    {
        id: 'mushroom',
        name: '香菇',
        category: 'vegetables',
        emoji: '🍄',
        hashimotoSafe: true,
        benefits: ['增强免疫', '维生素D', '多糖'],
        servingSize: '50-100g/次',
        nutrients: { vitaminD: 18, fiber: 2.5 }
    },
    {
        id: 'tomato',
        name: '番茄',
        category: 'vegetables',
        emoji: '🍅',
        hashimotoSafe: true,
        benefits: ['番茄红素', '抗氧化', '护心'],
        servingSize: '1-2个/天',
        nutrients: { vitaminC: 14, lycopene: 2573 }
    },
    {
        id: 'cabbage',
        name: '卷心菜',
        category: 'vegetables',
        emoji: '🥬',
        hashimotoSafe: false,
        benefits: ['维生素K', '膳食纤维', '低热量'],
        warning: '十字花科，煮熟后适量',
        servingSize: '少量，50-80g/次',
        nutrients: { vitaminK: 76, vitaminC: 36 }
    },

    // 水果
    {
        id: 'blueberry',
        name: '蓝莓',
        category: 'fruits',
        emoji: '🫐',
        hashimotoSafe: true,
        benefits: ['抗氧化', '护眼', '低糖'],
        servingSize: '50-100g/天',
        nutrients: { vitaminC: 9.7, fiber: 2.4 }
    },
    {
        id: 'banana',
        name: '香蕉',
        category: 'fruits',
        emoji: '🍌',
        hashimotoSafe: true,
        benefits: ['补钾', '助眠', '能量'],
        servingSize: '1根/天',
        nutrients: { potassium: 358, vitaminB6: 0.4 }
    },
    {
        id: 'orange',
        name: '橙子',
        category: 'fruits',
        emoji: '🍊',
        hashimotoSafe: true,
        benefits: ['维生素C', '增强免疫', '促进铁吸收'],
        servingSize: '1个/天',
        nutrients: { vitaminC: 53, fiber: 2.4 }
    },
    {
        id: 'avocado',
        name: '牛油果',
        category: 'fruits',
        emoji: '🥑',
        hashimotoSafe: true,
        benefits: ['健康脂肪', '维生素E', '钾'],
        servingSize: '半个/次',
        nutrients: { fat: 15, vitaminE: 2.1, potassium: 485 }
    },
    {
        id: 'strawberry',
        name: '草莓',
        category: 'fruits',
        emoji: '🍓',
        hashimotoSafe: true,
        benefits: ['低糖水果', '维生素C', '抗氧化'],
        servingSize: '10颗左右/次',
        nutrients: { vitaminC: 58, fiber: 2 }
    },

    // 坚果
    {
        id: 'brazil_nuts',
        name: '巴西坚果',
        category: 'nuts',
        emoji: '🌰',
        hashimotoSafe: true,
        benefits: ['硒含量极高', '甲状腺必需', '抗氧化'],
        servingSize: '2-3颗/天',
        nutrients: { selenium: 1917, vitaminE: 5.7 }
    },
    {
        id: 'walnuts',
        name: '核桃',
        category: 'nuts',
        emoji: '🧠',
        hashimotoSafe: true,
        benefits: ['Omega-3', '健脑', '抗炎'],
        servingSize: '3-5个/天',
        nutrients: { omega3: 9.1, vitaminE: 0.7 }
    },
    {
        id: 'almonds',
        name: '杏仁',
        category: 'nuts',
        emoji: '🥜',
        hashimotoSafe: true,
        benefits: ['维生素E', '镁', '健康脂肪'],
        servingSize: '15-20颗/天',
        nutrients: { vitaminE: 25.6, magnesium: 270 }
    },

    // 谷物
    {
        id: 'oats',
        name: '燕麦',
        category: 'grains',
        emoji: '🥣',
        hashimotoSafe: true,
        benefits: ['β-葡聚糖', '降胆固醇', '饱腹感'],
        servingSize: '40-50g/次',
        nutrients: { fiber: 10.6, protein: 16 }
    },
    {
        id: 'brown_rice',
        name: '糙米',
        category: 'grains',
        emoji: '🍚',
        hashimotoSafe: true,
        benefits: ['全谷物', 'B族维生素', '膳食纤维'],
        servingSize: '适量',
        nutrients: { fiber: 3.5, magnesium: 143 }
    },
    {
        id: 'millet',
        name: '小米',
        category: 'grains',
        emoji: '🌾',
        hashimotoSafe: true,
        benefits: ['养胃', '易消化', 'B族维生素'],
        servingSize: '50-100g/次',
        nutrients: { vitaminB1: 0.4, iron: 2.8 }
    },

    // 乳制品
    {
        id: 'yogurt',
        name: '酸奶',
        category: 'dairy',
        emoji: '🥛',
        hashimotoSafe: true,
        benefits: ['益生菌', '钙质', '蛋白质'],
        servingSize: '150-200ml/天',
        nutrients: { calcium: 110, protein: 10 }
    },
    {
        id: 'cheese',
        name: '奶酪',
        category: 'dairy',
        emoji: '🧀',
        hashimotoSafe: true,
        benefits: ['高钙', '蛋白质', 'B12'],
        servingSize: '30g/天',
        nutrients: { calcium: 721, protein: 25 }
    },
    {
        id: 'soy_milk',
        name: '豆浆',
        category: 'dairy',
        emoji: '🥛',
        hashimotoSafe: false,
        benefits: ['植物蛋白', '异黄酮', '低脂'],
        warning: '大豆制品，影响药物吸收，需间隔4小时',
        servingSize: '200ml/次',
        nutrients: { protein: 3.3, isoflavones: 25 }
    },

    // 海鲜
    {
        id: 'shrimp',
        name: '虾仁',
        category: 'seafood',
        emoji: '🦐',
        hashimotoSafe: true,
        benefits: ['低脂高蛋白', '含硒', '易消化'],
        servingSize: '100g/次',
        nutrients: { protein: 24, selenium: 38 }
    },
    {
        id: 'seaweed',
        name: '海带',
        category: 'seafood',
        emoji: '🌿',
        hashimotoSafe: false,
        benefits: ['富含碘', '矿物质', '膳食纤维'],
        warning: '高碘食物，桥本患者需遵医嘱限量',
        servingSize: '遵医嘱',
        nutrients: { iodine: '极高', calcium: 168 }
    },
]

// 禁忌分类
export const CONTRAINDICATIONS = [
    {
        category: '高碘食物',
        reason: '加重桥本甲状腺炎',
        foods: ['海带', '紫菜', '龙虾', '海参', '加碘盐'],
        icon: '🦐'
    },
    {
        category: '十字花科蔬菜',
        reason: '含致甲状腺肿物质',
        foods: ['西兰花', '卷心菜', '羽衣甘蓝', '花椰菜', '萝卜'],
        icon: '🥦',
        note: '充分煮熟可降低影响'
    },
    {
        category: '大豆制品',
        reason: '影响甲状腺素吸收',
        foods: ['豆腐', '豆浆', '纳豆', '毛豆'],
        icon: '🫘',
        note: '与药物间隔4小时可适量'
    },
]

// 推荐搭配
export const RECOMMENDED_COMBOS = [
    {
        name: '补硒套餐',
        foods: ['巴西坚果', '三文鱼', '鸡蛋'],
        benefit: '硒是甲状腺激素合成的关键'
    },
    {
        name: '抗炎组合',
        foods: ['蓝莓', '三文鱼', '核桃'],
        benefit: 'Omega-3和抗氧化剂减少炎症'
    },
    {
        name: '补铁搭配',
        foods: ['牛肉', '菠菜', '橙子'],
        benefit: '维C促进铁吸收'
    },
]

// 搜索和过滤
export function searchFoods(query: string, category?: string): Food[] {
    let result = FOODS

    if (category && category !== 'all') {
        result = result.filter(f => f.category === category)
    }

    if (query) {
        const q = query.toLowerCase()
        result = result.filter(f =>
            f.name.includes(q) ||
            f.benefits.some(b => b.includes(q))
        )
    }

    return result
}

// 获取安全/禁忌食物
export function getSafeFoods(): Food[] {
    return FOODS.filter(f => f.hashimotoSafe)
}

export function getCautionFoods(): Food[] {
    return FOODS.filter(f => !f.hashimotoSafe)
}
