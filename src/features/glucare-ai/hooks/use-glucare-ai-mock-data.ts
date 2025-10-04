import { useState } from "react";
import dayjs from "dayjs";
import type {
  GlucoseDataPoint,
  AIRecommendation,
  RiskAssessment,
  GlucoseForecast,
  AIAnalysis,
  PatientData,
  AIResponse,
} from "../types";
import { RISK_LEVELS } from "../types";

// Simple UUID generator
// const generateId = () => Math.random().toString(36).substr(2, 9);

export const useGlucareAIMockData = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastAnalysis, setLastAnalysis] = useState<AIResponse | null>(null);

  // Generate mock glucose data with predictions
  const generateGlucoseData = (): GlucoseDataPoint[] => {
    const data: GlucoseDataPoint[] = [];
    const now = dayjs();
    
    // Historical data (last 24 hours)
    for (let i = 23; i >= 0; i--) {
      const timestamp = now.subtract(i, 'hours');
      const baseValue = 5.5 + Math.sin(i * 0.3) * 1.5 + Math.random() * 0.8;
      data.push({
        timestamp: timestamp.toISOString(),
        value: Math.round(baseValue * 10) / 10,
        unit: 'mmol/l',
        type: 'actual',
        confidence: 95,
      });
    }
    
    // Predicted data (next 4 hours)
    const lastValue = data[data.length - 1].value;
    for (let i = 1; i <= 4; i++) {
      const timestamp = now.add(i, 'hours');
      const predictedValue = lastValue + (Math.random() - 0.5) * 2;
      data.push({
        timestamp: timestamp.toISOString(),
        value: Math.round(predictedValue * 10) / 10,
        unit: 'mmol/l',
        type: 'predicted',
        confidence: Math.max(60, 90 - i * 10),
      });
    }
    
    return data;
  };

  const generateMockRecommendations = (): AIRecommendation[] => [
    {
      id: '1',
      type: 'sugar_control',
      priority: 'high',
      title: 'Контроль сахара',
      description: 'Уровень сахара выше нормы. Рекомендуется измерить через 2 часа.',
      action: 'Измерить сахар через 2 часа',
      icon: '🩸',
      color: '#ff4d4f',
      estimatedImpact: 'Снижение риска на 30%',
      timeframe: '2 часа',
    },
    {
      id: '2',
      type: 'activity',
      priority: 'medium',
      title: 'Физическая активность',
      description: 'Лёгкая прогулка поможет снизить уровень сахара.',
      action: 'Прогулка 15-20 минут',
      icon: '🚶',
      color: '#52c41a',
      estimatedImpact: 'Снижение сахара на 1-2 ммоль/л',
      timeframe: '15-20 минут',
    },
    {
      id: '3',
      type: 'medication',
      priority: 'medium',
      title: 'Лекарства',
      description: 'Не забудьте принять метформин согласно расписанию.',
      action: 'Принять метформин 500мг',
      icon: '💊',
      color: '#1890ff',
      estimatedImpact: 'Стабилизация уровня сахара',
      timeframe: 'Сейчас',
    },
    {
      id: '4',
      type: 'nutrition',
      priority: 'low',
      title: 'Питание',
      description: 'Следующий приём пищи должен содержать меньше углеводов.',
      action: 'Выбрать продукты с низким ГИ',
      icon: '🥗',
      color: '#fa8c16',
      estimatedImpact: 'Предотвращение скачков сахара',
      timeframe: 'Следующий приём пищи',
    },
  ];

  const generateRiskAssessment = (): RiskAssessment => {
    const riskLevels = ['low', 'medium', 'high', 'critical'] as const;
    const randomRisk = riskLevels[Math.floor(Math.random() * riskLevels.length)];
    
    return {
      level: randomRisk,
      score: randomRisk === 'low' ? 25 : randomRisk === 'medium' ? 55 : randomRisk === 'high' ? 75 : 90,
      factors: [
        'Высокий уровень сахара',
        'Нерегулярный приём лекарств',
        'Низкая физическая активность',
      ],
      description: RISK_LEVELS[randomRisk].description,
      color: RISK_LEVELS[randomRisk].color,
      icon: RISK_LEVELS[randomRisk].icon,
    };
  };

  const generateForecast = (): GlucoseForecast => ({
    nextHour: {
      value: 6.8 + Math.random() * 2,
      trend: Math.random() > 0.5 ? 'rising' : 'falling',
      confidence: 85,
    },
    next4Hours: {
      value: 6.5 + Math.random() * 1.5,
      trend: 'stable',
      confidence: 70,
    },
    next24Hours: {
      minValue: 4.5,
      maxValue: 8.2,
      averageValue: 6.3,
      riskLevel: 'medium',
    },
  });

  const generatePatientData = (): PatientData => ({
    glucose: {
      current: 7.2,
      unit: 'mmol/l',
      lastMeasurement: dayjs().subtract(30, 'minutes').toISOString(),
      trend: 'rising',
    },
    meals: {
      lastMeal: 'Овсянка с ягодами',
      lastMealType: 'breakfast',
      lastMealTime: dayjs().subtract(2, 'hours').toISOString(),
      calories: 320,
    },
    medications: {
      lastTaken: 'Метформин 500мг',
      medication: 'Метформин',
      nextDue: dayjs().add(4, 'hours').toISOString(),
      adherence: 85,
    },
    activity: {
      lastActivity: 'Прогулка',
      lastActivityType: 'walking',
      lastActivityDuration: 30,
      totalToday: 45,
    },
    mood: {
      lastMood: 'good',
      lastMoodTime: dayjs().subtract(1, 'hour').toISOString(),
      averageMood: 2.3,
    },
  });

  const generateAIAnalysis = (): AIAnalysis => ({
    currentStatus: {
      glucose: 7.2,
      trend: 'rising',
      riskLevel: 'medium',
      timeInRange: 65,
    },
    patterns: {
      mealImpact: 0.7,
      activityImpact: 0.6,
      medicationEffectiveness: 0.8,
      moodCorrelation: 0.4,
    },
    insights: [
      'Уровень сахара повышается после завтрака',
      'Физическая активность эффективно снижает сахар',
      'Лекарства работают стабильно',
      'Настроение влияет на контроль диабета',
    ],
    recommendations: generateMockRecommendations(),
    forecast: generateForecast(),
  });

  const analyzeData = async (): Promise<AIResponse> => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysis = generateAIAnalysis();
    const riskAssessment = generateRiskAssessment();
    const forecast = generateForecast();
    
    const response: AIResponse = {
      analysis,
      riskAssessment,
      recommendations: analysis.recommendations,
      forecast,
      timestamp: dayjs().toISOString(),
      processingTime: 2000,
    };
    
    setLastAnalysis(response);
    setIsAnalyzing(false);
    
    return response;
  };

  const getGlucoseData = (): GlucoseDataPoint[] => {
    return generateGlucoseData();
  };

  const getPatientData = (): PatientData => {
    return generatePatientData();
  };

  const getRecommendationsByPriority = (priority: 'low' | 'medium' | 'high' | 'critical') => {
    if (!lastAnalysis) return [];
    return lastAnalysis.recommendations.filter(rec => rec.priority === priority);
  };

  const getRecommendationsByType = (type: 'sugar_control' | 'medication' | 'activity' | 'nutrition' | 'general') => {
    if (!lastAnalysis) return [];
    return lastAnalysis.recommendations.filter(rec => rec.type === type);
  };

  const getRiskTrend = () => {
    if (!lastAnalysis) return 'stable';
    // Mock trend calculation
    const trends = ['improving', 'stable', 'worsening'] as const;
    return trends[Math.floor(Math.random() * trends.length)];
  };

  const getTimeInRange = () => {
    if (!lastAnalysis) return 0;
    return lastAnalysis.analysis.currentStatus.timeInRange;
  };

  const getGlucoseTrend = () => {
    if (!lastAnalysis) return 'stable';
    return lastAnalysis.analysis.currentStatus.trend;
  };

  const getNextRecommendedAction = () => {
    if (!lastAnalysis) return null;
    return lastAnalysis.recommendations.find(rec => rec.priority === 'high') || lastAnalysis.recommendations[0];
  };

  return {
    isAnalyzing,
    lastAnalysis,
    analyzeData,
    getGlucoseData,
    getPatientData,
    getRecommendationsByPriority,
    getRecommendationsByType,
    getRiskTrend,
    getTimeInRange,
    getGlucoseTrend,
    getNextRecommendedAction,
  };
};
