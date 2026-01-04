// ===== 甲减/桥本患者食物数据库 =====
// 包含中式食材和营养信息，以及桥本患者的禁忌筛选

const FoodDatabase = {
  // 食物分类
  categories: {
    protein: { name: '优质蛋白', icon: '🥩', color: '#e74c3c' },
    vegetables: { name: '蔬菜类', icon: '🥬', color: '#27ae60' },
    fruits: { name: '水果类', icon: '🍎', color: '#f39c12' },
    grains: { name: '谷物类', icon: '🌾', color: '#d4a574' },
    seafood: { name: '海鲜类', icon: '🐟', color: '#3498db' },
    dairy: { name: '乳制品', icon: '🥛', color: '#9b59b6' },
    nuts: { name: '坚果类', icon: '🥜', color: '#8d6e63' },
    herbs: { name: '药食同源', icon: '🌿', color: '#16a085' }
  },

  // 完整食物数据库
  foods: [
    // 优质蛋白类
    {
      id: 'salmon',
      name: '三文鱼',
      category: 'protein',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300',
      hashimotoSafe: true,
      benefits: ['富含Omega-3', '优质蛋白质', '抗炎作用'],
      nutrients: { protein: 25, omega3: 2.3, selenium: 36 },
      description: '深海鱼类，富含优质蛋白质和Omega-3脂肪酸，有助于减少炎症反应。',
      cookingTips: '建议清蒸或烤制，避免油炸。',
      servingSize: '100-150g/次'
    },
    {
      id: 'chicken_breast',
      name: '鸡胸肉',
      category: 'protein',
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=300',
      hashimotoSafe: true,
      benefits: ['低脂高蛋白', '易消化', '含硒丰富'],
      nutrients: { protein: 23, fat: 3.6, selenium: 27 },
      description: '优质蛋白质来源，脂肪含量低，适合甲减患者补充蛋白质。',
      cookingTips: '可水煮、蒸制或少油煎制。',
      servingSize: '100-120g/次'
    },
    {
      id: 'eggs',
      name: '鸡蛋',
      category: 'protein',
      image: 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=300',
      hashimotoSafe: true,
      benefits: ['完全蛋白质', '含胆碱', '维生素D'],
      nutrients: { protein: 13, choline: 147, vitaminD: 20 },
      description: '营养价值极高的完全蛋白质，含有人体必需的所有氨基酸。',
      cookingTips: '水煮蛋最佳，避免生食。',
      servingSize: '1-2个/天'
    },

    // 蔬菜类
    {
      id: 'spinach_cooked',
      name: '熟菠菜',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300',
      hashimotoSafe: true,
      benefits: ['富含铁质', '叶酸丰富', '抗氧化'],
      nutrients: { iron: 3.6, folate: 194, vitaminK: 483 },
      description: '深绿色叶菜，富含铁质和叶酸，煮熟后更适合甲减患者。',
      cookingTips: '必须充分煮熟，可炒制或做汤。',
      servingSize: '100-150g/次',
      warning: '生菠菜含草酸，需煮熟食用'
    },
    {
      id: 'carrot',
      name: '胡萝卜',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300',
      hashimotoSafe: true,
      benefits: ['β-胡萝卜素', '护眼明目', '增强免疫'],
      nutrients: { betaCarotene: 8285, fiber: 2.8, potassium: 320 },
      description: '富含β-胡萝卜素，有助于维护甲状腺健康。',
      cookingTips: '炒制或蒸煮，加少量油脂有助吸收。',
      servingSize: '100g/次'
    },
    {
      id: 'broccoli_cooked',
      name: '熟西兰花',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300',
      hashimotoSafe: false,
      benefits: ['维生素C', '抗癌成分', '膳食纤维'],
      nutrients: { vitaminC: 89, fiber: 2.6, folate: 63 },
      description: '十字花科蔬菜，营养丰富但含致甲状腺肿物质。',
      cookingTips: '充分煮熟可降低致甲状腺肿物质。',
      servingSize: '少量食用，50-80g/次',
      warning: '十字花科，含致甲状腺肿物质，需限量'
    },

    // 水果类
    {
      id: 'blueberry',
      name: '蓝莓',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=300',
      hashimotoSafe: true,
      benefits: ['强抗氧化', '保护神经', '低升糖'],
      nutrients: { vitaminC: 9.7, fiber: 2.4, manganese: 0.3 },
      description: '超级食物，富含花青素，抗氧化能力极强。',
      cookingTips: '生吃或加入酸奶。',
      servingSize: '50-100g/次'
    },
    {
      id: 'apple',
      name: '苹果',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
      hashimotoSafe: true,
      benefits: ['果胶丰富', '辅助排毒', '调节血糖'],
      nutrients: { fiber: 2.4, vitaminC: 4.6, potassium: 107 },
      description: '富含果胶，有助于肠道健康和排毒。',
      cookingTips: '建议连皮吃（清洗干净）。',
      servingSize: '1个/天'
    },

    // 谷物类
    {
      id: 'brown_rice',
      name: '糙米',
      category: 'grains',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300',
      hashimotoSafe: true,
      benefits: ['膳食纤维', 'B族维生素', '稳定血糖'],
      nutrients: { fiber: 1.8, vitaminB: '丰富', magnesium: 43 },
      description: '未精加工的稻米，保留了更多营养成分。',
      cookingTips: '浸泡后煮饭，口感更好。',
      servingSize: '1碗/餐'
    },
    {
      id: 'quinoa',
      name: '藜麦',
      category: 'grains',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300',
      hashimotoSafe: true,
      benefits: ['完全蛋白', '无麸质', '矿物质丰富'],
      nutrients: { protein: 4.4, fiber: 2.8, magnesium: 64 },
      description: '营养全面的伪谷物，无麸质，适合敏感人群。',
      cookingTips: '煮沙拉或作为主食。',
      servingSize: '50-100g/次'
    },

    // 坚果类
    {
      id: 'brazil_nut',
      name: '巴西坚果',
      category: 'nuts',
      image: 'https://images.unsplash.com/photo-1532635211-8ec15f2ce05c?w=300',
      hashimotoSafe: true,
      benefits: ['硒之王', '甲状腺守护', '抗氧化'],
      nutrients: { selenium: 1917, magnesium: 376, fat: 66 },
      description: '含硒量最高的食物，硒是甲状腺激素合成的关键。',
      cookingTips: '直接食用，不可过量。',
      servingSize: '每天1-2颗即可',
      warning: '硒含量极高，严禁过量'
    },
    {
      id: 'walnut',
      name: '核桃',
      category: 'nuts',
      image: 'https://images.unsplash.com/photo-1588619461327-0402b8045958?w=300',
      hashimotoSafe: true,
      benefits: ['补脑', 'Omega-3', '抗炎'],
      nutrients: { omega3: 9, vitaminE: 0.7, magnesium: 158 },
      description: '形状似脑，富含Omega-3脂肪酸。',
      cookingTips: '生吃或烤制。',
      servingSize: '2-3个/天'
    },

    // 药食同源
    {
      id: 'seaweed',
      name: '海带',
      category: 'herbs',
      image: 'https://images.unsplash.com/photo-1621876547630-4e3852024194?w=300',
      hashimotoSafe: false,
      benefits: ['富含碘', '软坚散结', '矿物质'],
      nutrients: { iodine: '极高', calcium: 168, iron: 2.8 },
      description: '含碘量极高，甲亢禁用，桥本甲减需遵医嘱限量。',
      cookingTips: '炖汤或凉拌。',
      servingSize: '遵医嘱，一般需限制',
      warning: '高碘食物，桥本患者需咨询医生'
    },
    {
      id: 'goji',
      name: '枸杞',
      category: 'herbs',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300',
      hashimotoSafe: true,
      benefits: ['滋补肝肾', '明目', '增强免疫'],
      nutrients: { carotene: '丰富', vitaminC: 48, iron: 3.3 },
      description: '传统滋补品，温和滋补，适合日常食用。',
      cookingTips: '泡茶、煮粥或煲汤。',
      servingSize: '10-20粒/天'
    },

    // ===== 扩展：更多蛋白质 =====
    {
      id: 'beef',
      name: '牛肉',
      category: 'protein',
      image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=300',
      hashimotoSafe: true,
      benefits: ['高蛋白', '富含铁', '锌含量高'],
      nutrients: { protein: 26, iron: 2.6, zinc: 4.8 },
      description: '优质红肉，补铁效果好，适合缺铁性贫血患者。',
      cookingTips: '炖煮或少油煎，避免烤焦。',
      servingSize: '100g/次'
    },
    {
      id: 'shrimp',
      name: '虾仁',
      category: 'seafood',
      image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300',
      hashimotoSafe: true,
      benefits: ['低脂高蛋白', '易消化', '含硒'],
      nutrients: { protein: 24, selenium: 38, omega3: 0.5 },
      description: '优质海鲜，碘含量适中，可适量食用。',
      cookingTips: '白灼或清炒。',
      servingSize: '100g/次'
    },
    {
      id: 'tofu',
      name: '豆腐',
      category: 'protein',
      image: 'https://images.unsplash.com/photo-1628690067279-5da7da98be07?w=300',
      hashimotoSafe: false,
      benefits: ['植物蛋白', '钙质丰富', '低热量'],
      nutrients: { protein: 8, calcium: 350, magnesium: 30 },
      description: '大豆制品含异黄酮，可能影响甲状腺素吸收。',
      cookingTips: '与服药间隔4小时。',
      servingSize: '50-100g/次',
      warning: '大豆制品，需与药物间隔服用'
    },

    // ===== 扩展：更多蔬菜 =====
    {
      id: 'sweet_potato',
      name: '红薯',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1596097635121-14b63a7a1a71?w=300',
      hashimotoSafe: true,
      benefits: ['膳食纤维', '维生素A', '抗氧化'],
      nutrients: { fiber: 3, vitaminA: 14187, potassium: 337 },
      description: '低升糖指数，适合血糖管理。',
      cookingTips: '蒸煮最佳，避免油炸。',
      servingSize: '1个中等大小/次'
    },
    {
      id: 'mushroom',
      name: '香菇',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=300',
      hashimotoSafe: true,
      benefits: ['增强免疫', '维生素D', '多糖'],
      nutrients: { vitaminD: 18, fiber: 2.5, selenium: 12 },
      description: '菌类食物，晒干后维生素D含量更高。',
      cookingTips: '炖煮或炒制。',
      servingSize: '50-100g/次'
    },
    {
      id: 'tomato',
      name: '番茄',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1546470427-227c7ba4bb8a?w=300',
      hashimotoSafe: true,
      benefits: ['番茄红素', '抗氧化', '护心'],
      nutrients: { vitaminC: 14, lycopene: 2573, potassium: 237 },
      description: '熟吃番茄红素吸收更好。',
      cookingTips: '加油烹制或生吃。',
      servingSize: '1-2个/天'
    },
    {
      id: 'cabbage',
      name: '卷心菜',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1594282486552-05a12c0f4051?w=300',
      hashimotoSafe: false,
      benefits: ['维生素K', '膳食纤维', '低热量'],
      nutrients: { vitaminK: 76, vitaminC: 36, fiber: 2.5 },
      description: '十字花科蔬菜，需限量食用。',
      cookingTips: '充分煮熟再吃。',
      servingSize: '少量，50-80g/次',
      warning: '十字花科蔬菜，煮熟后适量'
    },
    {
      id: 'kale',
      name: '羽衣甘蓝',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?w=300',
      hashimotoSafe: false,
      benefits: ['超级食物', '维生素丰富', '抗炎'],
      nutrients: { vitaminK: 389, vitaminC: 93, calcium: 254 },
      description: '营养密度高但属十字花科需限量。',
      cookingTips: '榨汁或炒熟。',
      servingSize: '少量，30-50g/次',
      warning: '十字花科，桥本患者慎食'
    },

    // ===== 扩展：更多水果 =====
    {
      id: 'banana',
      name: '香蕉',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
      hashimotoSafe: true,
      benefits: ['补钾', '助眠', '润肠'],
      nutrients: { potassium: 358, vitaminB6: 0.4, magnesium: 27 },
      description: '天然能量棒，适合运动前后食用。',
      cookingTips: '直接食用或做奶昔。',
      servingSize: '1根/天'
    },
    {
      id: 'orange',
      name: '橙子',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=300',
      hashimotoSafe: true,
      benefits: ['维生素C', '增强免疫', '抗氧化'],
      nutrients: { vitaminC: 53, fiber: 2.4, folate: 30 },
      description: '新鲜橙子比橙汁更健康。',
      cookingTips: '直接食用最佳。',
      servingSize: '1个/天'
    },
    {
      id: 'avocado',
      name: '牛油果',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300',
      hashimotoSafe: true,
      benefits: ['健康脂肪', '维生素E', '护肤'],
      nutrients: { fat: 15, vitaminE: 2.1, potassium: 485 },
      description: '富含单不饱和脂肪酸，营养密度高。',
      cookingTips: '切片直接吃或做沙拉。',
      servingSize: '半个/次'
    },
    {
      id: 'strawberry',
      name: '草莓',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300',
      hashimotoSafe: true,
      benefits: ['低糖水果', '维生素C', '抗氧化'],
      nutrients: { vitaminC: 58, fiber: 2, manganese: 0.4 },
      description: '低升糖水果，适合控糖人群。',
      cookingTips: '洗净直接吃。',
      servingSize: '10颗左右/次'
    },
    {
      id: 'kiwi',
      name: '猕猴桃',
      category: 'fruits',
      image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=300',
      hashimotoSafe: true,
      benefits: ['维C之王', '助消化', '护眼'],
      nutrients: { vitaminC: 92, vitaminK: 40, potassium: 312 },
      description: '一颗满足每日维C需求。',
      cookingTips: '对半切开挖着吃。',
      servingSize: '1-2个/天'
    },

    // ===== 扩展：更多坚果 =====
    {
      id: 'almond',
      name: '杏仁',
      category: 'nuts',
      image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300',
      hashimotoSafe: true,
      benefits: ['维生素E', '健康脂肪', '饱腹感'],
      nutrients: { vitaminE: 25.6, magnesium: 270, protein: 21 },
      description: '每日一小把有益心血管健康。',
      cookingTips: '生吃或烤制。',
      servingSize: '15-20颗/天'
    },
    {
      id: 'cashew',
      name: '腰果',
      category: 'nuts',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300',
      hashimotoSafe: true,
      benefits: ['锌含量高', '蛋白质', '健康脂肪'],
      nutrients: { zinc: 5.8, magnesium: 292, iron: 6.7 },
      description: '口感香脆，注意不要过量。',
      cookingTips: '生吃或烘烤。',
      servingSize: '10-15颗/天'
    },

    // ===== 扩展：更多谷物 =====
    {
      id: 'oats',
      name: '燕麦',
      category: 'grains',
      image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=300',
      hashimotoSafe: true,
      benefits: ['β-葡聚糖', '降胆固醇', '饱腹感'],
      nutrients: { fiber: 10.6, protein: 16, magnesium: 177 },
      description: '优质全谷物，适合早餐。',
      cookingTips: '煮粥或做隔夜燕麦。',
      servingSize: '40-50g干燕麦/次'
    },
    {
      id: 'millet',
      name: '小米',
      category: 'grains',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300',
      hashimotoSafe: true,
      benefits: ['养胃', '易消化', 'B族维生素'],
      nutrients: { vitaminB1: 0.4, iron: 2.8, magnesium: 114 },
      description: '传统养胃食材，适合熬粥。',
      cookingTips: '熬粥或蒸饭。',
      servingSize: '50-100g/次'
    },

    // ===== 扩展：乳制品 =====
    {
      id: 'yogurt',
      name: '酸奶',
      category: 'dairy',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300',
      hashimotoSafe: true,
      benefits: ['益生菌', '钙质', '蛋白质'],
      nutrients: { calcium: 110, protein: 10, probiotics: '丰富' },
      description: '选无糖或低糖款更健康。',
      cookingTips: '直接吃或配水果。',
      servingSize: '150-200ml/天'
    },
    {
      id: 'cheese',
      name: '奶酪',
      category: 'dairy',
      image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=300',
      hashimotoSafe: true,
      benefits: ['高钙', '蛋白质', '维生素B12'],
      nutrients: { calcium: 721, protein: 25, vitaminB12: 1.6 },
      description: '补钙首选，注意选低钠款。',
      cookingTips: '直接吃或配餐。',
      servingSize: '30g/天'
    },

    // ===== 扩展：禁忌食物说明 =====
    {
      id: 'soy_milk',
      name: '豆浆',
      category: 'dairy',
      image: 'https://images.unsplash.com/photo-1600430186638-27d55b97e30f?w=300',
      hashimotoSafe: false,
      benefits: ['植物蛋白', '异黄酮', '低脂'],
      nutrients: { protein: 3.3, calcium: 25, isoflavones: 25 },
      description: '可能干扰甲状腺素吸收，需间隔4小时。',
      cookingTips: '与药物间隔服用。',
      servingSize: '200ml/次',
      warning: '大豆制品，影响药物吸收'
    },
    {
      id: 'cauliflower',
      name: '花椰菜',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=300',
      hashimotoSafe: false,
      benefits: ['维生素C', '抗癌', '膳食纤维'],
      nutrients: { vitaminC: 48, fiber: 2, vitaminK: 15.5 },
      description: '十字花科蔬菜，需限量且煮熟食用。',
      cookingTips: '充分煮熟再吃。',
      servingSize: '少量，50-80g/次',
      warning: '十字花科，桥本患者限量'
    },
    {
      id: 'radish',
      name: '白萝卜',
      category: 'vegetables',
      image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=300',
      hashimotoSafe: false,
      benefits: ['消食', '润肺', '低热量'],
      nutrients: { vitaminC: 21, potassium: 233, fiber: 1.6 },
      description: '十字花科蔬菜，适量煮熟食用。',
      cookingTips: '炖汤或煮熟。',
      servingSize: '适量，不宜过多',
      warning: '十字花科蔬菜'
    }
  ],

  // 禁忌食物分类
  contraindications: [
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
    {
      category: '麸质食物',
      reason: '可能加重自身免疫',
      foods: ['面包', '面条', '饼干', '蛋糕'],
      icon: '🍞',
      note: '无麸质过敏可适量'
    },
    {
      category: '加工食品',
      reason: '含添加剂和反式脂肪',
      foods: ['薯片', '方便面', '火腿肠', '罐头'],
      icon: '🍟'
    }
  ],

  // 推荐搭配
  recommendedCombinations: [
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
    {
      name: '护胃早餐',
      foods: ['小米', '红薯', '香蕉'],
      benefit: '养胃易消化'
    }
  ]
};

// Expose for global usage if needed (backward compatibility)
if (typeof window !== 'undefined') {
  window.FoodDatabase = FoodDatabase;
}

export default FoodDatabase;
