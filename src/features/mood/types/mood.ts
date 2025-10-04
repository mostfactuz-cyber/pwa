export interface Mood {
  id: string;
  mood: 'good' | 'normal' | 'bad';
  recordedAt: string;
  comment?: string;
}

export interface MoodStatistics {
  totalMoods: number;
  goodMoods: number;
  normalMoods: number;
  badMoods: number;
  averageMood: number; // 1-3 scale (1=bad, 2=normal, 3=good)
  lastWeekTrend: 'improving' | 'declining' | 'stable';
  moodDistribution: {
    good: number;
    normal: number;
    bad: number;
  };
}

export interface CreateMoodRequest {
  mood: 'good' | 'normal' | 'bad';
  comment?: string;
}

export interface UpdateMoodRequest {
  mood?: 'good' | 'normal' | 'bad';
  comment?: string;
}

export interface MoodOption {
  value: 'good' | 'normal' | 'bad';
  label: string;
  emoji: string;
  description: string;
  color: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  {
    value: 'good',
    label: 'Хорошее',
    emoji: '😊',
    description: 'Отличное настроение',
    color: '#52c41a',
  },
  {
    value: 'normal',
    label: 'Нормальное',
    emoji: '😐',
    description: 'Обычное настроение',
    color: '#1890ff',
  },
  {
    value: 'bad',
    label: 'Плохое',
    emoji: '😔',
    description: 'Плохое настроение',
    color: '#ff4d4f',
  },
];

export const MOOD_SCALE = {
  good: 3,
  normal: 2,
  bad: 1,
} as const;
