import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import type {
  SugarMeasurement,
  SugarMeasurementStatistics,
  CreateSugarMeasurementRequest,
  UpdateSugarMeasurementRequest,
  SugarRange,
} from '../types';
import { SUGAR_RANGES } from '../types';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useSugarMockData = () => {
  const [measurements, setMeasurements] = useState<SugarMeasurement[]>(() => {
    const stored = localStorage.getItem('mockSugarMeasurements');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        value: 5.2,
        unit: 'mmol/l',
        timeOfDay: 'morning',
        measuredAt: dayjs().subtract(1, 'day').hour(8).minute(0).toISOString(),
        notes: 'Хорошее самочувствие'
      },
      {
        id: '2',
        value: 7.8,
        unit: 'mmol/l',
        timeOfDay: 'after_meal',
        measuredAt: dayjs().subtract(1, 'day').hour(14).minute(30).toISOString(),
        notes: 'После обеда'
      },
      {
        id: '3',
        value: 4.9,
        unit: 'mmol/l',
        timeOfDay: 'night',
        measuredAt: dayjs().subtract(1, 'day').hour(22).minute(0).toISOString(),
      },
      {
        id: '4',
        value: 6.1,
        unit: 'mmol/l',
        timeOfDay: 'morning',
        measuredAt: dayjs().hour(8).minute(15).toISOString(),
        notes: 'Сегодня утром'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('mockSugarMeasurements', JSON.stringify(measurements));
  }, [measurements]);

  const addMeasurement = (data: CreateSugarMeasurementRequest) => {
    const newMeasurement: SugarMeasurement = {
      id: generateId(),
      measuredAt: dayjs().toISOString(),
      ...data,
    };
    setMeasurements(prev => [newMeasurement, ...prev]);
  };

  const updateMeasurement = (id: string, data: UpdateSugarMeasurementRequest) => {
    setMeasurements(prev =>
      prev.map(measurement =>
        measurement.id === id ? { ...measurement, ...data } : measurement
      )
    );
  };

  const deleteMeasurement = (id: string) => {
    setMeasurements(prev => prev.filter(measurement => measurement.id !== id));
  };

  const getSugarRange = (value: number): SugarRange => {
    if (value < 3.5) return SUGAR_RANGES.low;
    if (value < 7.0) return SUGAR_RANGES.normal;
    if (value < 10.0) return SUGAR_RANGES.elevated;
    if (value < 13.0) return SUGAR_RANGES.high;
    return SUGAR_RANGES.critical;
  };

  const getStatistics = (): SugarMeasurementStatistics => {
    if (measurements.length === 0) {
      return {
        averageValue: 0,
        minValue: 0,
        maxValue: 0,
        totalMeasurements: 0,
        normalRangeCount: 0,
        highRangeCount: 0,
        lowRangeCount: 0,
        criticalRangeCount: 0,
        lastWeekTrend: 'stable',
      };
    }

    const values = measurements.map(m => m.value);
    const averageValue = values.reduce((sum, val) => sum + val, 0) / values.length;
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);

    let normalRangeCount = 0;
    let highRangeCount = 0;
    let lowRangeCount = 0;
    let criticalRangeCount = 0;

    measurements.forEach(measurement => {
      const range = getSugarRange(measurement.value);
      if (range === SUGAR_RANGES.normal) normalRangeCount++;
      else if (range === SUGAR_RANGES.elevated || range === SUGAR_RANGES.high) highRangeCount++;
      else if (range === SUGAR_RANGES.low) lowRangeCount++;
      else if (range === SUGAR_RANGES.critical) criticalRangeCount++;
    });

    // Calculate trend for last week
    const lastWeek = dayjs().subtract(7, 'days');
    const lastWeekMeasurements = measurements
      .filter(m => dayjs(m.measuredAt).isAfter(lastWeek))
      .sort((a, b) => dayjs(a.measuredAt).valueOf() - dayjs(b.measuredAt).valueOf());

    let lastWeekTrend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (lastWeekMeasurements.length >= 2) {
      const firstHalf = lastWeekMeasurements.slice(0, Math.floor(lastWeekMeasurements.length / 2));
      const secondHalf = lastWeekMeasurements.slice(Math.floor(lastWeekMeasurements.length / 2));
      
      const firstHalfAvg = firstHalf.reduce((sum, m) => sum + m.value, 0) / firstHalf.length;
      const secondHalfAvg = secondHalf.reduce((sum, m) => sum + m.value, 0) / secondHalf.length;
      
      const difference = secondHalfAvg - firstHalfAvg;
      if (difference > 0.5) lastWeekTrend = 'increasing';
      else if (difference < -0.5) lastWeekTrend = 'decreasing';
    }

    return {
      averageValue,
      minValue,
      maxValue,
      totalMeasurements: measurements.length,
      normalRangeCount,
      highRangeCount,
      lowRangeCount,
      criticalRangeCount,
      lastWeekTrend,
    };
  };

  const getRecentMeasurements = (limit: number = 10) => {
    return measurements
      .sort((a, b) => dayjs(b.measuredAt).valueOf() - dayjs(a.measuredAt).valueOf())
      .slice(0, limit);
  };

  const getMeasurementsByDateRange = (startDate: string, endDate: string) => {
    return measurements.filter(measurement => {
      const measurementDate = dayjs(measurement.measuredAt);
      return measurementDate.isAfter(dayjs(startDate)) && measurementDate.isBefore(dayjs(endDate));
    });
  };

  return {
    measurements,
    addMeasurement,
    updateMeasurement,
    deleteMeasurement,
    getSugarRange,
    getStatistics,
    getRecentMeasurements,
    getMeasurementsByDateRange,
  };
};
