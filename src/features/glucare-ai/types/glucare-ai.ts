export interface GlucoseDataPoint {
  timestamp: string;
  value: number;
  unit: 'mmol/l' | 'mg/dl';
  type: 'actual' | 'predicted';
  confidence?: number; // 0-100%
}

export interface AIRecommendation {
  id: string;
  type: 'sugar_control' | 'medication' | 'activity' | 'nutrition' | 'general';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  action: string;
  icon: string;
  color: string;
  estimatedImpact: string;
  timeframe: string;
}

export interface RiskAssessment {
  level: 'low' | 'medium' | 'high' | 'critical';
  score: number; // 0-100
  factors: string[];
  description: string;
  color: string;
  icon: string;
}

export interface GlucoseForecast {
  nextHour: {
    value: number;
    trend: 'rising' | 'falling' | 'stable';
    confidence: number;
  };
  next4Hours: {
    value: number;
    trend: 'rising' | 'falling' | 'stable';
    confidence: number;
  };
  next24Hours: {
    minValue: number;
    maxValue: number;
    averageValue: number;
    riskLevel: 'low' | 'medium' | 'high';
  };
}

export interface AIAnalysis {
  currentStatus: {
    glucose: number;
    trend: 'rising' | 'falling' | 'stable';
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    timeInRange: number; // percentage
  };
  patterns: {
    mealImpact: number; // correlation with meals
    activityImpact: number; // correlation with activity
    medicationEffectiveness: number; // how well meds are working
    moodCorrelation: number; // correlation with mood
  };
  insights: string[];
  recommendations: AIRecommendation[];
  forecast: GlucoseForecast;
}

export interface PatientData {
  glucose: {
    current: number;
    unit: 'mmol/l' | 'mg/dl';
    lastMeasurement: string;
    trend: 'rising' | 'falling' | 'stable';
  };
  meals: {
    lastMeal: string;
    lastMealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    lastMealTime: string;
    calories: number;
  };
  medications: {
    lastTaken: string;
    medication: string;
    nextDue: string;
    adherence: number; // percentage
  };
  activity: {
    lastActivity: string;
    lastActivityType: string;
    lastActivityDuration: number;
    totalToday: number; // minutes
  };
  mood: {
    lastMood: 'good' | 'normal' | 'bad';
    lastMoodTime: string;
    averageMood: number; // 1-3 scale
  };
}

export interface AIResponse {
  analysis: AIAnalysis;
  riskAssessment: RiskAssessment;
  recommendations: AIRecommendation[];
  forecast: GlucoseForecast;
  timestamp: string;
  processingTime: number; // milliseconds
}

export const RISK_LEVELS = {
  low: {
    label: 'Низкий риск',
    color: '#52c41a',
    icon: '✅',
    description: 'Уровень сахара в норме, продолжайте текущий режим',
  },
  medium: {
    label: 'Средний риск',
    color: '#faad14',
    icon: '⚠️',
    description: 'Требуется внимание, следите за уровнем сахара',
  },
  high: {
    label: 'Высокий риск',
    color: '#ff4d4f',
    icon: '🚨',
    description: 'Немедленно примите меры для снижения сахара',
  },
  critical: {
    label: 'Критический риск',
    color: '#722ed1',
    icon: '🆘',
    description: 'Срочно обратитесь к врачу или вызовите скорую',
  },
};

export const RECOMMENDATION_TYPES = {
  sugar_control: {
    label: 'Контроль сахара',
    icon: '🩸',
    color: '#ff4d4f',
  },
  medication: {
    label: 'Лекарства',
    icon: '💊',
    color: '#1890ff',
  },
  activity: {
    label: 'Активность',
    icon: '🏃',
    color: '#52c41a',
  },
  nutrition: {
    label: 'Питание',
    icon: '🍎',
    color: '#fa8c16',
  },
  general: {
    label: 'Общие',
    icon: '💡',
    color: '#722ed1',
  },
};

export const PRIORITY_LEVELS = {
  low: {
    label: 'Низкий',
    color: '#52c41a',
    icon: '🟢',
  },
  medium: {
    label: 'Средний',
    color: '#faad14',
    icon: '🟡',
  },
  high: {
    label: 'Высокий',
    color: '#ff4d4f',
    icon: '🔴',
  },
  critical: {
    label: 'Критический',
    color: '#722ed1',
    icon: '🆘',
  },
};
