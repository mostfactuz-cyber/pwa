export interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  portionSize?: 'small' | 'medium' | 'large';
  calories?: number;
  carbohydrates?: number;
  eatenAt: string;
  notes?: string;
}

export interface MealStatistics {
  totalMeals: number;
  averageCalories: number;
  totalCalories: number;
  mealsByType: {
    breakfast: number;
    lunch: number;
    dinner: number;
    snack: number;
  };
  lastWeekTrend: 'increasing' | 'decreasing' | 'stable';
}

export interface CreateMealRequest {
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  portionSize?: 'small' | 'medium' | 'large';
  calories?: number;
  carbohydrates?: number;
  notes?: string;
}

export interface UpdateMealRequest {
  type?: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description?: string;
  portionSize?: 'small' | 'medium' | 'large';
  calories?: number;
  carbohydrates?: number;
  notes?: string;
}

export interface MealType {
  value: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  label: string;
  icon: string;
  description: string;
  color: string;
}

export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  commonFoods: string[];
}

export const MEAL_TYPES: MealType[] = [
  {
    value: 'breakfast',
    label: 'Завтрак',
    icon: '🥐',
    description: 'Утренний приём пищи',
    color: '#faad14',
  },
  {
    value: 'lunch',
    label: 'Обед',
    icon: '🍲',
    description: 'Дневной приём пищи',
    color: '#52c41a',
  },
  {
    value: 'dinner',
    label: 'Ужин',
    icon: '🍛',
    description: 'Вечерний приём пищи',
    color: '#1890ff',
  },
  {
    value: 'snack',
    label: 'Перекус',
    icon: '🥪',
    description: 'Лёгкий перекус',
    color: '#722ed1',
  },
];

export const FOOD_CATEGORIES: FoodCategory[] = [
  {
    id: 'bread',
    name: 'Хлеб',
    icon: '🍞',
    color: '#faad14',
    commonFoods: ['Хлеб', 'Булочка', 'Тост', 'Печенье', 'Крекеры'],
  },
  {
    id: 'meat',
    name: 'Мясо',
    icon: '🥩',
    color: '#ff4d4f',
    commonFoods: ['Курица', 'Говядина', 'Свинина', 'Рыба', 'Колбаса'],
  },
  {
    id: 'vegetables',
    name: 'Овощи',
    icon: '🥬',
    color: '#52c41a',
    commonFoods: ['Салат', 'Помидоры', 'Огурцы', 'Морковь', 'Картофель'],
  },
  {
    id: 'fruits',
    name: 'Фрукты',
    icon: '🍎',
    color: '#fa8c16',
    commonFoods: ['Яблоко', 'Банан', 'Апельсин', 'Груша', 'Виноград'],
  },
  {
    id: 'dairy',
    name: 'Молочные',
    icon: '🥛',
    color: '#13c2c2',
    commonFoods: ['Молоко', 'Йогурт', 'Сыр', 'Творог', 'Кефир'],
  },
  {
    id: 'sweets',
    name: 'Сладкое',
    icon: '🍰',
    color: '#eb2f96',
    commonFoods: ['Торт', 'Шоколад', 'Мороженое', 'Пирожное', 'Конфеты'],
  },
  {
    id: 'grains',
    name: 'Крупы',
    icon: '🌾',
    color: '#faad14',
    commonFoods: ['Гречка', 'Рис', 'Овсянка', 'Пшено', 'Перловка'],
  },
  {
    id: 'beverages',
    name: 'Напитки',
    icon: '🥤',
    color: '#1890ff',
    commonFoods: ['Чай', 'Кофе', 'Сок', 'Компот', 'Вода'],
  },
];

export const PORTION_SIZES = [
  { value: 'small', label: 'Маленькая', icon: '🥄', description: 'До 200 ккал' },
  { value: 'medium', label: 'Средняя', icon: '🍽️', description: '200-500 ккал' },
  { value: 'large', label: 'Большая', icon: '🍽️🍽️', description: 'Свыше 500 ккал' },
];
