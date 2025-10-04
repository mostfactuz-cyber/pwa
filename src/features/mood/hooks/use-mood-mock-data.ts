import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import type {
  Mood,
  MoodStatistics,
  CreateMoodRequest,
  UpdateMoodRequest,
} from '../types';
import { MOOD_SCALE } from '../types';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useMoodMockData = () => {
  const [moods, setMoods] = useState<Mood[]>(() => {
    const stored = localStorage.getItem('mockMoods');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        mood: 'good',
        recordedAt: dayjs().subtract(2, 'days').hour(9).minute(0).toISOString(),
        comment: 'Отлично выспался',
      },
      {
        id: '2',
        mood: 'normal',
        recordedAt: dayjs().subtract(2, 'days').hour(18).minute(30).toISOString(),
        comment: 'Обычный день',
      },
      {
        id: '3',
        mood: 'bad',
        recordedAt: dayjs().subtract(1, 'day').hour(8).minute(0).toISOString(),
        comment: 'Плохо спал ночью',
      },
      {
        id: '4',
        mood: 'good',
        recordedAt: dayjs().subtract(1, 'day').hour(19).minute(0).toISOString(),
        comment: 'Хорошо провёл время с семьёй',
      },
      {
        id: '5',
        mood: 'normal',
        recordedAt: dayjs().hour(7).minute(30).toISOString(),
        comment: 'Утреннее настроение',
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('mockMoods', JSON.stringify(moods));
  }, [moods]);

  const addMood = (data: CreateMoodRequest) => {
    const newMood: Mood = {
      id: generateId(),
      recordedAt: dayjs().toISOString(),
      ...data,
    };
    setMoods(prev => [newMood, ...prev]);
  };

  const updateMood = (id: string, data: UpdateMoodRequest) => {
    setMoods(prev =>
      prev.map(mood => (mood.id === id ? { ...mood, ...data } : mood))
    );
  };

  const deleteMood = (id: string) => {
    setMoods(prev => prev.filter(mood => mood.id !== id));
  };

  const getStatistics = (): MoodStatistics => {
    if (moods.length === 0) {
      return {
        totalMoods: 0,
        goodMoods: 0,
        normalMoods: 0,
        badMoods: 0,
        averageMood: 2,
        lastWeekTrend: 'stable',
        moodDistribution: {
          good: 0,
          normal: 0,
          bad: 0,
        },
      };
    }

    const goodMoods = moods.filter(m => m.mood === 'good').length;
    const normalMoods = moods.filter(m => m.mood === 'normal').length;
    const badMoods = moods.filter(m => m.mood === 'bad').length;

    const totalMoods = moods.length;
    const averageMood = moods.reduce((sum, mood) => {
      return sum + (MOOD_SCALE[mood.mood] || 2);
    }, 0) / totalMoods;

    // Calculate trend for last week
    const lastWeek = dayjs().subtract(7, 'days');
    const lastWeekMoods = moods
      .filter(m => dayjs(m.recordedAt).isAfter(lastWeek))
      .sort((a, b) => dayjs(a.recordedAt).valueOf() - dayjs(b.recordedAt).valueOf());

    let lastWeekTrend: 'improving' | 'declining' | 'stable' = 'stable';
    if (lastWeekMoods.length >= 2) {
      const firstHalf = lastWeekMoods.slice(0, Math.floor(lastWeekMoods.length / 2));
      const secondHalf = lastWeekMoods.slice(Math.floor(lastWeekMoods.length / 2));
      
      const firstHalfAvg = firstHalf.reduce((sum, m) => sum + (MOOD_SCALE[m.mood] || 2), 0) / firstHalf.length;
      const secondHalfAvg = secondHalf.reduce((sum, m) => sum + (MOOD_SCALE[m.mood] || 2), 0) / secondHalf.length;
      
      const difference = secondHalfAvg - firstHalfAvg;
      if (difference > 0.2) lastWeekTrend = 'improving';
      else if (difference < -0.2) lastWeekTrend = 'declining';
    }

    return {
      totalMoods,
      goodMoods,
      normalMoods,
      badMoods,
      averageMood,
      lastWeekTrend,
      moodDistribution: {
        good: (goodMoods / totalMoods) * 100,
        normal: (normalMoods / totalMoods) * 100,
        bad: (badMoods / totalMoods) * 100,
      },
    };
  };

  const getRecentMoods = (limit: number = 10) => {
    return moods
      .sort((a, b) => dayjs(b.recordedAt).valueOf() - dayjs(a.recordedAt).valueOf())
      .slice(0, limit);
  };

  const getMoodsByDateRange = (startDate: string, endDate: string) => {
    return moods.filter(mood => {
      const moodDate = dayjs(mood.recordedAt);
      return moodDate.isAfter(dayjs(startDate)) && moodDate.isBefore(dayjs(endDate));
    });
  };

  const getTodayMoods = () => {
    const today = dayjs().startOf('day');
    return moods.filter(mood => 
      dayjs(mood.recordedAt).isSame(today, 'day')
    );
  };

  const getMoodsByType = (moodType: 'good' | 'normal' | 'bad') => {
    return moods.filter(mood => mood.mood === moodType);
  };

  const getLastMood = () => {
    if (moods.length === 0) return null;
    return moods.sort((a, b) => dayjs(b.recordedAt).valueOf() - dayjs(a.recordedAt).valueOf())[0];
  };

  return {
    moods,
    addMood,
    updateMood,
    deleteMood,
    getStatistics,
    getRecentMoods,
    getMoodsByDateRange,
    getTodayMoods,
    getMoodsByType,
    getLastMood,
  };
};
