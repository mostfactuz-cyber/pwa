export interface SugarMeasurement {
  id: string;
  value: number;
  unit: 'mmol/l' | 'mg/dl';
  timeOfDay: 'morning' | 'before_meal' | 'after_meal' | 'night';
  measuredAt: string;
  notes?: string;
}

export interface SugarMeasurementStatistics {
  averageValue: number;
  minValue: number;
  maxValue: number;
  totalMeasurements: number;
  normalRangeCount: number;
  highRangeCount: number;
  lowRangeCount: number;
  criticalRangeCount: number;
  lastWeekTrend: 'increasing' | 'decreasing' | 'stable';
}

export interface CreateSugarMeasurementRequest {
  value: number;
  unit: 'mmol/l' | 'mg/dl';
  timeOfDay: 'morning' | 'before_meal' | 'after_meal' | 'night';
  notes?: string;
}

export interface UpdateSugarMeasurementRequest {
  value?: number;
  unit?: 'mmol/l' | 'mg/dl';
  timeOfDay?: 'morning' | 'before_meal' | 'after_meal' | 'night';
  notes?: string;
}

export interface SugarRange {
  min: number;
  max: number;
  color: string;
  label: string;
  description: string;
}

export const SUGAR_RANGES: Record<string, SugarRange> = {
  low: {
    min: 0,
    max: 3.5,
    color: '#1890ff',
    label: 'Низкий',
    description: 'Требует внимания'
  },
  normal: {
    min: 3.5,
    max: 7.0,
    color: '#52c41a',
    label: 'Норма',
    description: 'Отлично!'
  },
  elevated: {
    min: 7.0,
    max: 10.0,
    color: '#faad14',
    label: 'Повышенный',
    description: 'Следите за питанием'
  },
  high: {
    min: 10.0,
    max: 13.0,
    color: '#ff7a45',
    label: 'Высокий',
    description: 'Обратитесь к врачу'
  },
  critical: {
    min: 13.0,
    max: 50.0,
    color: '#ff4d4f',
    label: 'Критический',
    description: 'Немедленно к врачу!'
  }
};

export const TIME_OF_DAY_OPTIONS = [
  {
    value: 'morning',
    label: 'Утро (натощак)',
    icon: '🕗',
    description: 'Измерение натощак утром'
  },
  {
    value: 'before_meal',
    label: 'Перед едой',
    icon: '🕛',
    description: 'Перед приемом пищи'
  },
  {
    value: 'after_meal',
    label: 'После еды',
    icon: '🕖',
    description: 'Через 2 часа после еды'
  },
  {
    value: 'night',
    label: 'На ночь',
    icon: '🌙',
    description: 'Перед сном'
  }
];
