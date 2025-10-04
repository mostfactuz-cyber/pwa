import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import type {
  Activity,
  ActivityStatistics,
  CreateActivityRequest,
  UpdateActivityRequest,
} from '../types';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useActivityMockData = () => {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const stored = localStorage.getItem('mockActivities');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        type: 'walking',
        duration: 30,
        completedAt: dayjs().subtract(1, 'day').hour(9).minute(0).toISOString(),
        notes: 'Утренняя прогулка в парке',
      },
      {
        id: '2',
        type: 'exercise',
        duration: 45,
        completedAt: dayjs().subtract(1, 'day').hour(18).minute(30).toISOString(),
        notes: 'Тренировка в зале',
      },
      {
        id: '3',
        type: 'yoga',
        duration: 30,
        completedAt: dayjs().hour(7).minute(0).toISOString(),
        notes: 'Утренняя йога',
      },
      {
        id: '4',
        type: 'cycling',
        duration: 60,
        completedAt: dayjs().hour(16).minute(0).toISOString(),
        notes: 'Велосипедная прогулка',
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('mockActivities', JSON.stringify(activities));
  }, [activities]);

  const addActivity = (data: CreateActivityRequest) => {
    const newActivity: Activity = {
      id: generateId(),
      completedAt: dayjs().toISOString(),
      ...data,
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const updateActivity = (id: string, data: UpdateActivityRequest) => {
    setActivities(prev =>
      prev.map(activity => (activity.id === id ? { ...activity, ...data } : activity))
    );
  };

  const deleteActivity = (id: string) => {
    setActivities(prev => prev.filter(activity => activity.id !== id));
  };

  const getStatistics = (): ActivityStatistics => {
    if (activities.length === 0) {
      return {
        totalActivities: 0,
        totalDuration: 0,
        averageDuration: 0,
        activitiesByType: {
          walking: 0,
          exercise: 0,
          yoga: 0,
          cycling: 0,
          swimming: 0,
        },
        lastWeekTrend: 'stable',
      };
    }

    const totalDuration = activities.reduce((sum, activity) => sum + activity.duration, 0);
    const averageDuration = totalDuration / activities.length;

    const activitiesByType = {
      walking: activities.filter(a => a.type === 'walking').length,
      exercise: activities.filter(a => a.type === 'exercise').length,
      yoga: activities.filter(a => a.type === 'yoga').length,
      cycling: activities.filter(a => a.type === 'cycling').length,
      swimming: activities.filter(a => a.type === 'swimming').length,
    };

    // Calculate trend for last week
    const lastWeek = dayjs().subtract(7, 'days');
    const lastWeekActivities = activities
      .filter(a => dayjs(a.completedAt).isAfter(lastWeek))
      .sort((a, b) => dayjs(a.completedAt).valueOf() - dayjs(b.completedAt).valueOf());

    let lastWeekTrend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (lastWeekActivities.length >= 2) {
      const firstHalf = lastWeekActivities.slice(0, Math.floor(lastWeekActivities.length / 2));
      const secondHalf = lastWeekActivities.slice(Math.floor(lastWeekActivities.length / 2));
      
      const firstHalfAvg = firstHalf.reduce((sum, a) => sum + a.duration, 0) / firstHalf.length;
      const secondHalfAvg = secondHalf.reduce((sum, a) => sum + a.duration, 0) / secondHalf.length;
      
      const difference = secondHalfAvg - firstHalfAvg;
      if (difference > 10) lastWeekTrend = 'increasing';
      else if (difference < -10) lastWeekTrend = 'decreasing';
    }

    return {
      totalActivities: activities.length,
      totalDuration,
      averageDuration,
      activitiesByType,
      lastWeekTrend,
    };
  };

  const getRecentActivities = (limit: number = 10) => {
    return activities
      .sort((a, b) => dayjs(b.completedAt).valueOf() - dayjs(a.completedAt).valueOf())
      .slice(0, limit);
  };

  const getActivitiesByDateRange = (startDate: string, endDate: string) => {
    return activities.filter(activity => {
      const activityDate = dayjs(activity.completedAt);
      return activityDate.isAfter(dayjs(startDate)) && activityDate.isBefore(dayjs(endDate));
    });
  };

  const getActivitiesByType = (type: string) => {
    return activities.filter(activity => activity.type === type);
  };

  const getTodayActivities = () => {
    const today = dayjs().startOf('day');
    return activities.filter(activity => 
      dayjs(activity.completedAt).isSame(today, 'day')
    );
  };

  return {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
    getStatistics,
    getRecentActivities,
    getActivitiesByDateRange,
    getActivitiesByType,
    getTodayActivities,
  };
};
