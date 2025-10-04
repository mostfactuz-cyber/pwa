export interface Medicine {
  id: string;
  name: string;
  dosage: number;
  unit: string;
  notes?: string;
  description?: string;
}

export interface MedicineSchedule {
  id: string;
  medicineId: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
  daysOfWeek: number[]; // 0 = Sunday, 1 = Monday, etc.
  isActive: boolean;
  medicine?: Medicine;
}

export interface MedicineIntake {
  id: string;
  schedule: MedicineSchedule;
  scheduledTime: string;
  status: 'pending' | 'taken' | 'skipped' | 'missed';
  takenAt: string | null;
}

export interface MedicineStatistics {
  overallAdherenceRate: number;
  totalTaken: number;
  totalSkipped: number;
  totalPending: number;
  dailyAdherence: DailyAdherence[];
}

export interface DailyAdherence {
  date: string;
  taken: number;
  skipped: number;
  pending: number;
  total: number;
  adherenceRate: number;
}

// Request/Response types
export interface CreateMedicineRequest {
  name: string;
  dosage: number;
  unit: string;
  notes?: string;
}

export interface UpdateMedicineRequest {
  name?: string;
  dosage?: number;
  unit?: string;
  notes?: string;
}

export interface CreateScheduleRequest {
  medicineId: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
  daysOfWeek: number[];
  isActive?: boolean;
}

export interface UpdateScheduleRequest {
  time?: string;
  period?: 'morning' | 'afternoon' | 'evening' | 'night';
  daysOfWeek?: number[];
  isActive?: boolean;
}

export interface MarkIntakeRequest {
  intakeId: string;
  status: 'taken' | 'skipped';
}