import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import type {
  Meal,
  MealStatistics,
  CreateMealRequest,
  UpdateMealRequest,
} from '../types';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useEatingMockData = () => {
  const [meals, setMeals] = useState<Meal[]>(() => {
    const stored = localStorage.getItem('mockMeals');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        type: 'breakfast',
        description: 'Овсянка с ягодами, кофе',
        portionSize: 'medium',
        calories: 320,
        carbohydrates: 45,
        eatenAt: dayjs().hour(8).minute(30).toISOString(),
        notes: 'Хороший завтрак',
      },
      {
        id: '2',
        type: 'lunch',
        description: 'Гречка с курицей, салат',
        portionSize: 'large',
        calories: 580,
        carbohydrates: 65,
        eatenAt: dayjs().hour(13).minute(0).toISOString(),
        notes: 'Сытный обед',
      },
      {
        id: '3',
        type: 'snack',
        description: 'Яблоко, йогурт',
        portionSize: 'small',
        calories: 180,
        carbohydrates: 25,
        eatenAt: dayjs().hour(16).minute(30).toISOString(),
      },
      {
        id: '4',
        type: 'dinner',
        description: 'Рыба с овощами, чай',
        portionSize: 'medium',
        calories: 420,
        carbohydrates: 30,
        eatenAt: dayjs().hour(19).minute(0).toISOString(),
        notes: 'Лёгкий ужин',
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('mockMeals', JSON.stringify(meals));
  }, [meals]);

  const addMeal = (data: CreateMealRequest) => {
    const newMeal: Meal = {
      id: generateId(),
      eatenAt: dayjs().toISOString(),
      ...data,
    };
    setMeals(prev => [newMeal, ...prev]);
  };

  const updateMeal = (id: string, data: UpdateMealRequest) => {
    setMeals(prev =>
      prev.map(meal => (meal.id === id ? { ...meal, ...data } : meal))
    );
  };

  const deleteMeal = (id: string) => {
    setMeals(prev => prev.filter(meal => meal.id !== id));
  };

  const getStatistics = (): MealStatistics => {
    if (meals.length === 0) {
      return {
        totalMeals: 0,
        averageCalories: 0,
        totalCalories: 0,
        mealsByType: {
          breakfast: 0,
          lunch: 0,
          dinner: 0,
          snack: 0,
        },
        lastWeekTrend: 'stable',
      };
    }

    const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
    const averageCalories = totalCalories / meals.length;

    const mealsByType = {
      breakfast: meals.filter(m => m.type === 'breakfast').length,
      lunch: meals.filter(m => m.type === 'lunch').length,
      dinner: meals.filter(m => m.type === 'dinner').length,
      snack: meals.filter(m => m.type === 'snack').length,
    };

    // Calculate trend for last week
    const lastWeek = dayjs().subtract(7, 'days');
    const lastWeekMeals = meals
      .filter(m => dayjs(m.eatenAt).isAfter(lastWeek))
      .sort((a, b) => dayjs(a.eatenAt).valueOf() - dayjs(b.eatenAt).valueOf());

    let lastWeekTrend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (lastWeekMeals.length >= 2) {
      const firstHalf = lastWeekMeals.slice(0, Math.floor(lastWeekMeals.length / 2));
      const secondHalf = lastWeekMeals.slice(Math.floor(lastWeekMeals.length / 2));
      
      const firstHalfAvg = firstHalf.reduce((sum, m) => sum + (m.calories || 0), 0) / firstHalf.length;
      const secondHalfAvg = secondHalf.reduce((sum, m) => sum + (m.calories || 0), 0) / secondHalf.length;
      
      const difference = secondHalfAvg - firstHalfAvg;
      if (difference > 50) lastWeekTrend = 'increasing';
      else if (difference < -50) lastWeekTrend = 'decreasing';
    }

    return {
      totalMeals: meals.length,
      averageCalories,
      totalCalories,
      mealsByType,
      lastWeekTrend,
    };
  };

  const getRecentMeals = (limit: number = 10) => {
    return meals
      .sort((a, b) => dayjs(b.eatenAt).valueOf() - dayjs(a.eatenAt).valueOf())
      .slice(0, limit);
  };

  const getMealsByDateRange = (startDate: string, endDate: string) => {
    return meals.filter(meal => {
      const mealDate = dayjs(meal.eatenAt);
      return mealDate.isAfter(dayjs(startDate)) && mealDate.isBefore(dayjs(endDate));
    });
  };

  const getMealsByType = (type: string) => {
    return meals.filter(meal => meal.type === type);
  };

  return {
    meals,
    addMeal,
    updateMeal,
    deleteMeal,
    getStatistics,
    getRecentMeals,
    getMealsByDateRange,
    getMealsByType,
  };
};
