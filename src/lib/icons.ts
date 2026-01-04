import {
    Beef, Fish, Carrot, Apple, Nut, Wheat, Milk, LayoutGrid,
    Search, Info, AlertTriangle, CheckCircle2, ChevronRight,
    Bean, IceCream, X, Leaf, AppWindow
} from 'lucide-react'

export const CategoryIcons = {
    all: LayoutGrid,
    protein: Beef,
    seafood: Fish,
    vegetables: Carrot,
    fruits: Apple,
    nuts: Nut,
    grains: Wheat,
    dairy: Milk,
}

// Map specific foods to icons or fallback to category icon
export const FoodIcons: Record<string, any> = {
    salmon: Fish,
    chicken: Beef,
    eggs: Bean,
    beef: Beef,
    tofu: Bean,
    spinach: Leaf,
    broccoli: Leaf,
    sweet_potato: Carrot,
    mushroom: Leaf,
    tomato: Apple,
    cabbage: Leaf,
    blueberry: Bean,
    banana: CheckCircle2,
    orange: Apple,
    avocado: AppWindow,
    strawberry: AppWindow,
    brazil_nuts: Nut,
    walnuts: Nut,
    almonds: Nut,
    oats: Wheat,
    brown_rice: Wheat,
    millet: Wheat,
    yogurt: IceCream,
    cheese: IceCream,
    soy_milk: Milk,
    shrimp: Fish,
    seaweed: Leaf,
}
