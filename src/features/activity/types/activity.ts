export interface Activity {
  id: string;
  type: 'walking' | 'exercise' | 'yoga' | 'cycling' | 'swimming';
  duration: number; // in minutes
  completedAt: string;
  notes?: string;
}

export interface ActivityStatistics {
  totalActivities: number;
  totalDuration: number; // in minutes
  averageDuration: number;
  activitiesByType: {
    walking: number;
    exercise: number;
    yoga: number;
    cycling: number;
    swimming: number;
  };
  lastWeekTrend: 'increasing' | 'decreasing' | 'stable';
}

export interface CreateActivityRequest {
  type: 'walking' | 'exercise' | 'yoga' | 'cycling' | 'swimming';
  duration: number;
  notes?: string;
}

export interface UpdateActivityRequest {
  type?: 'walking' | 'exercise' | 'yoga' | 'cycling' | 'swimming';
  duration?: number;
  notes?: string;
}

export interface ActivityType {
  value: 'walking' | 'exercise' | 'yoga' | 'cycling' | 'swimming';
  label: string;
  icon: string;
  description: string;
  color: string;
  defaultDuration: number; // in minutes
}

export const ACTIVITY_TYPES: ActivityType[] = [
  {
    value: 'walking',
    label: 'Прогулка',
    icon: '🚶‍♂️',
    description: 'Ходьба на свежем воздухе',
    color: '#52c41a',
    defaultDuration: 30,
  },
  {
    value: 'exercise',
    label: 'Спорт/тренировка',
    icon: '🏃',
    description: 'Физические упражнения',
    color: '#ff4d4f',
    defaultDuration: 45,
  },
  {
    value: 'yoga',
    label: 'Йога/растяжка',
    icon: '🧘',
    description: 'Йога и упражнения на растяжку',
    color: '#722ed1',
    defaultDuration: 30,
  },
  {
    value: 'cycling',
    label: 'Велосипед',
    icon: '🚲',
    description: 'Езда на велосипеде',
    color: '#1890ff',
    defaultDuration: 40,
  },
  {
    value: 'swimming',
    label: 'Плавание',
    icon: '🏊',
    description: 'Плавание в бассейне или водоёме',
    color: '#13c2c2',
    defaultDuration: 30,
  },
];

export const DURATION_OPTIONS = [
  { value: 15, label: '15 мин', icon: '⏱️' },
  { value: 30, label: '30 мин', icon: '⏰' },
  { value: 45, label: '45 мин', icon: '⏲️' },
  { value: 60, label: '1 час', icon: '🕐' },
  { value: 90, label: '1.5 часа', icon: '🕑' },
  { value: 120, label: '2 часа', icon: '🕒' },
];
