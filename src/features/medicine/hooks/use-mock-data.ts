import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
// Simple UUID generator
const generateId = () => Math.random().toString(36).substr(2, 9);
import type {
  Medicine,
  MedicineSchedule,
  MedicineIntake,
  MedicineStatistics,
  CreateMedicineRequest,
  UpdateMedicineRequest,
  CreateScheduleRequest,
  UpdateScheduleRequest,
} from '../types';

interface DailyAdherence {
  date: string;
  taken: number;
  skipped: number;
  pending: number;
  total: number;
  adherenceRate: number;
}

export const useMockData = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const stored = localStorage.getItem('mockMedicines');
    return stored ? JSON.parse(stored) : [
      { id: 'med1', name: 'Метформин', dosage: 500, unit: 'мг', notes: 'Принимать после еды' },
      { id: 'med2', name: 'Инсулин короткий', dosage: 10, unit: 'ед', notes: 'Перед едой' },
      { id: 'med3', name: 'Инсулин длительный', dosage: 20, unit: 'ед', notes: 'Вечером' },
    ];
  });

  const [schedules, setSchedules] = useState<MedicineSchedule[]>(() => {
    const stored = localStorage.getItem('mockSchedules');
    return stored ? JSON.parse(stored) : [
      { id: 'sch1', medicineId: 'med1', time: '08:00', period: 'morning', daysOfWeek: [1, 2, 3, 4, 5], isActive: true },
      { id: 'sch2', medicineId: 'med2', time: '12:30', period: 'afternoon', daysOfWeek: [1, 2, 3, 4, 5], isActive: true },
      { id: 'sch3', medicineId: 'med3', time: '19:00', period: 'evening', daysOfWeek: [0, 1, 2, 3, 4, 5, 6], isActive: true },
    ];
  });

  const [intakes, setIntakes] = useState<MedicineIntake[]>(() => {
    const stored = localStorage.getItem('mockIntakes');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('mockMedicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('mockSchedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    localStorage.setItem('mockIntakes', JSON.stringify(intakes));
  }, [intakes]);

  // Generate today's intakes based on schedules
  useEffect(() => {
    const generateTodayIntakes = () => {
      const today = dayjs().startOf('day');
      const currentDayOfWeek = dayjs().day(); // 0 for Sunday, 1 for Monday

      const newIntakes: MedicineIntake[] = [];
      schedules.forEach(schedule => {
        if (schedule.isActive && schedule.daysOfWeek.includes(currentDayOfWeek)) {
          const medicine = medicines.find(med => med.id === schedule.medicineId);
          if (medicine) {
            const intakeTime = dayjs(`${today.format('YYYY-MM-DD')} ${schedule.time}`);
            const existingIntake = intakes.find(
              i => i.schedule.id === schedule.id && dayjs(i.scheduledTime).isSame(intakeTime, 'minute')
            );

            if (!existingIntake) {
              newIntakes.push({
                id: generateId(),
                schedule: { ...schedule, medicine },
                scheduledTime: intakeTime.toISOString(),
                status: 'pending',
                takenAt: null,
              });
            }
          }
        }
      });

      // Filter out intakes from previous days and add new ones
      const filteredIntakes = intakes.filter(i => dayjs(i.scheduledTime).isSame(today, 'day'));
      setIntakes([...filteredIntakes, ...newIntakes]);
    };

    generateTodayIntakes();
    const interval = setInterval(generateTodayIntakes, 60 * 1000); // Regenerate every minute
    return () => clearInterval(interval);
  }, [medicines, schedules, intakes]); // Re-run if medicines, schedules, or intakes change

  const addMedicine = (data: CreateMedicineRequest) => {
    const newMedicine: Medicine = { id: generateId(), ...data };
    setMedicines(prev => [...prev, newMedicine]);
  };

  const updateMedicine = (id: string, data: UpdateMedicineRequest) => {
    setMedicines(prev => prev.map(med => (med.id === id ? { ...med, ...data } : med)));
  };

  const deleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(med => med.id !== id));
    setSchedules(prev => prev.filter(sch => sch.medicineId !== id)); // Also delete associated schedules
    setIntakes(prev => prev.filter(intake => intake.schedule.medicineId !== id)); // Also delete associated intakes
  };

  const addSchedule = (data: CreateScheduleRequest) => {
    const newSchedule: MedicineSchedule = { 
      id: generateId(), 
      isActive: true,
      ...data 
    };
    setSchedules(prev => [...prev, newSchedule]);
  };

  const updateSchedule = (id: string, data: UpdateScheduleRequest) => {
    setSchedules(prev => prev.map(sch => (sch.id === id ? { ...sch, ...data } : sch)));
  };

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(sch => sch.id !== id));
    setIntakes(prev => prev.filter(intake => intake.schedule.id !== id)); // Also delete associated intakes
  };

  const markIntake = (intakeId: string, status: 'taken' | 'skipped') => {
    setIntakes(prev =>
      prev.map(intake =>
        intake.id === intakeId
          ? { ...intake, status, takenAt: status === 'taken' ? dayjs().toISOString() : null }
          : intake
      )
    );
  };

  const getStatistics = (): MedicineStatistics => {
    const now = dayjs();

    let totalTaken = 0;
    let totalSkipped = 0;
    let totalPending = 0;
    let totalScheduled = 0;

    const dailyAdherenceMap = new Map<string, DailyAdherence>();

    intakes.forEach(intake => {
      const intakeDate = dayjs(intake.scheduledTime).format('YYYY-MM-DD');
      if (!dailyAdherenceMap.has(intakeDate)) {
        dailyAdherenceMap.set(intakeDate, {
          date: intakeDate,
          taken: 0,
          skipped: 0,
          pending: 0,
          total: 0,
          adherenceRate: 0,
        });
      }
      const dailyStats = dailyAdherenceMap.get(intakeDate)!;
      dailyStats.total++;

      if (intake.status === 'taken') {
        dailyStats.taken++;
        totalTaken++;
      } else if (intake.status === 'skipped') {
        dailyStats.skipped++;
        totalSkipped++;
      } else {
        // If it's pending and scheduled for today or past, count as pending
        if (dayjs(intake.scheduledTime).isBefore(now) || dayjs(intake.scheduledTime).isSame(now, 'minute')) {
          dailyStats.pending++;
          totalPending++;
        }
      }
      totalScheduled++;
    });

    const dailyAdherence = Array.from(dailyAdherenceMap.values()).map(dailyStats => {
      dailyStats.adherenceRate = dailyStats.total > 0 ? (dailyStats.taken / dailyStats.total) * 100 : 0;
      return dailyStats;
    }).sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf());

    const overallAdherenceRate = totalScheduled > 0 ? (totalTaken / totalScheduled) * 100 : 0;

    return {
      overallAdherenceRate,
      totalTaken,
      totalSkipped,
      totalPending,
      dailyAdherence,
    };
  };

  return {
    medicines,
    schedules,
    intakes,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    markIntake,
    getStatistics,
  };
};
