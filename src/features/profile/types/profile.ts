export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  diabetesType: 'type1' | 'type2' | 'gestational' | 'prediabetes';
  diagnosisDate: string;
  doctorName: string;
  doctorPhone: string;
  emergencyContact: string;
  emergencyPhone: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileSettings {
  notifications: {
    medicine: boolean;
    sugar: boolean;
    eating: boolean;
    activity: boolean;
    mood: boolean;
  };
  reminders: {
    medicine: boolean;
    sugar: boolean;
    eating: boolean;
    activity: boolean;
  };
  privacy: {
    shareWithFamily: boolean;
    shareWithDoctor: boolean;
    shareStatistics: boolean;
  };
  units: {
    sugar: 'mmol/l' | 'mg/dl';
    temperature: 'celsius' | 'fahrenheit';
  };
  language: 'ru' | 'en' | 'uz';
  theme: 'light' | 'dark' | 'auto';
}

export interface ProfileStatistics {
  totalDays: number;
  medicineAdherence: number;
  averageSugar: number;
  totalMeals: number;
  totalActivities: number;
  moodTrend: 'improving' | 'declining' | 'stable';
  lastLogin: string;
  streakDays: number;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt: string;
  category: 'medicine' | 'sugar' | 'eating' | 'activity' | 'mood' | 'general';
}

export interface UpdateProfileRequest {
  fullName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  diabetesType?: 'type1' | 'type2' | 'gestational' | 'prediabetes';
  diagnosisDate?: string;
  doctorName?: string;
  doctorPhone?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  avatar?: string;
}

export interface UpdateSettingsRequest {
  notifications?: Partial<ProfileSettings['notifications']>;
  reminders?: Partial<ProfileSettings['reminders']>;
  privacy?: Partial<ProfileSettings['privacy']>;
  units?: Partial<ProfileSettings['units']>;
  language?: ProfileSettings['language'];
  theme?: ProfileSettings['theme'];
}

export const DIABETES_TYPES = [
  {
    value: 'type1',
    label: 'Сахарный диабет 1 типа',
    description: 'Инсулинозависимый диабет',
    color: '#ff4d4f',
  },
  {
    value: 'type2',
    label: 'Сахарный диабет 2 типа',
    description: 'Инсулинонезависимый диабет',
    color: '#1890ff',
  },
  {
    value: 'gestational',
    label: 'Гестационный диабет',
    description: 'Диабет беременных',
    color: '#722ed1',
  },
  {
    value: 'prediabetes',
    label: 'Предиабет',
    description: 'Преддиабетическое состояние',
    color: '#fa8c16',
  },
];

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Мужской', icon: '👨' },
  { value: 'female', label: 'Женский', icon: '👩' },
  { value: 'other', label: 'Другой', icon: '👤' },
];

export const LANGUAGE_OPTIONS = [
  { value: 'ru', label: 'Русский', flag: '🇷🇺' },
  { value: 'en', label: 'English', flag: '🇺🇸' },
  { value: 'uz', label: 'O\'zbek', flag: '🇺🇿' },
];

export const THEME_OPTIONS = [
  { value: 'light', label: 'Светлая', icon: '☀️' },
  { value: 'dark', label: 'Тёмная', icon: '🌙' },
  { value: 'auto', label: 'Авто', icon: '🔄' },
];
