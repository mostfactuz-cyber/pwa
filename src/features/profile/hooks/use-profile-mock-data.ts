import { useState, useEffect } from "react";
import dayjs from "dayjs";
import type {
  UserProfile,
  ProfileSettings,
  ProfileStatistics,
  UpdateProfileRequest,
  UpdateSettingsRequest,
  Achievement,
} from "../types";

// Simple UUID generator (currently unused)
// const generateId = () => Math.random().toString(36).substr(2, 9);

export const useProfileMockData = () => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem("mockProfile");
    return stored
      ? JSON.parse(stored)
      : {
          id: "1",
          fullName: "Азизбек Ахмедов",
          email: "azizbek@example.com",
          phone: "+998901234567",
          dateOfBirth: "1985-03-15",
          gender: "male",
          diabetesType: "type2",
          diagnosisDate: "2020-06-10",
          doctorName: "Др. Смирнова А.И.",
          doctorPhone: "+998901234568",
          emergencyContact: "Мама - Ахмедова М.",
          emergencyPhone: "+998901234569",
          avatar: "",
          createdAt: dayjs().subtract(2, "years").toISOString(),
          updatedAt: dayjs().toISOString(),
        };
  });

  const [settings, setSettings] = useState<ProfileSettings>(() => {
    const stored = localStorage.getItem("mockProfileSettings");
    return stored
      ? JSON.parse(stored)
      : {
          notifications: {
            medicine: true,
            sugar: true,
            eating: false,
            activity: false,
            mood: false,
          },
          reminders: {
            medicine: true,
            sugar: true,
            eating: false,
            activity: false,
          },
          privacy: {
            shareWithFamily: true,
            shareWithDoctor: true,
            shareStatistics: false,
          },
          units: {
            sugar: "mmol/l",
            temperature: "celsius",
          },
          language: "ru",
          theme: "light",
        };
  });

  const [achievements] = useState<Achievement[]>(() => {
    const stored = localStorage.getItem("mockAchievements");
    return stored
      ? JSON.parse(stored)
      : [
          {
            id: "1",
            title: "Первые шаги",
            description: "Создал профиль в приложении",
            icon: "🎯",
            color: "#52c41a",
            unlockedAt: dayjs().subtract(2, "years").toISOString(),
            category: "general",
          },
          {
            id: "2",
            title: "Регулярность",
            description: "7 дней подряд принимал лекарства",
            icon: "💊",
            color: "#1890ff",
            unlockedAt: dayjs().subtract(1, "month").toISOString(),
            category: "medicine",
          },
          {
            id: "3",
            title: "Контроль сахара",
            description: "Измерил сахар 30 раз",
            icon: "🩸",
            color: "#ff4d4f",
            unlockedAt: dayjs().subtract(2, "weeks").toISOString(),
            category: "sugar",
          },
          {
            id: "4",
            title: "Активный образ жизни",
            description: "Записал 10 активностей",
            icon: "🏃",
            color: "#fa8c16",
            unlockedAt: dayjs().subtract(1, "week").toISOString(),
            category: "activity",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("mockProfile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("mockProfileSettings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem("mockAchievements", JSON.stringify(achievements));
  }, [achievements]);

  const updateProfile = (data: UpdateProfileRequest) => {
    setProfile((prev) => ({
      ...prev,
      ...data,
      updatedAt: dayjs().toISOString(),
    }));
  };

  const updateSettings = (data: UpdateSettingsRequest) => {
    setSettings((prev) => ({
      ...prev,
      ...data,
      notifications: { ...prev.notifications, ...data.notifications },
      reminders: { ...prev.reminders, ...data.reminders },
      privacy: { ...prev.privacy, ...data.privacy },
      units: { ...prev.units, ...data.units },
    }));
  };

  const getStatistics = (): ProfileStatistics => {
    // Mock statistics - in real app would be calculated from actual data
    return {
      totalDays: dayjs().diff(dayjs(profile.createdAt), "days"),
      medicineAdherence: 85.5,
      averageSugar: 6.8,
      totalMeals: 156,
      totalActivities: 42,
      moodTrend: "stable",
      lastLogin: dayjs().toISOString(),
      streakDays: 7,
      achievements: achievements,
    };
  };

  const getAge = () => {
    return dayjs().diff(dayjs(profile.dateOfBirth), "years");
  };

  const getDiabetesDuration = () => {
    return dayjs().diff(dayjs(profile.diagnosisDate), "years");
  };

  const getUnlockedAchievements = () => {
    return achievements.filter((achievement) => achievement.unlockedAt);
  };

  const getRecentAchievements = (limit: number = 5) => {
    return achievements
      .filter((achievement) => achievement.unlockedAt)
      .sort(
        (a, b) => dayjs(b.unlockedAt).valueOf() - dayjs(a.unlockedAt).valueOf()
      )
      .slice(0, limit);
  };

  const getAchievementsByCategory = (category: string) => {
    return achievements.filter(
      (achievement) => achievement.category === category
    );
  };

  const getProfileCompletion = () => {
    const requiredFields = [
      profile.fullName,
      profile.email,
      profile.phone,
      profile.dateOfBirth,
      profile.gender,
      profile.diabetesType,
      profile.diagnosisDate,
      profile.doctorName,
      profile.doctorPhone,
      profile.emergencyContact,
      profile.emergencyPhone,
    ];

    const filledFields = requiredFields.filter(
      (field) => field && field.trim() !== ""
    ).length;
    return Math.round((filledFields / requiredFields.length) * 100);
  };

  const getHealthScore = () => {
    const stats = getStatistics();
    const medicineScore = stats.medicineAdherence;
    const sugarScore =
      stats.averageSugar <= 7
        ? 100
        : Math.max(0, 100 - (stats.averageSugar - 7) * 20);
    const activityScore = Math.min(100, (stats.totalActivities / 30) * 100);

    return Math.round((medicineScore + sugarScore + activityScore) / 3);
  };

  return {
    profile,
    settings,
    achievements,
    updateProfile,
    updateSettings,
    getStatistics,
    getAge,
    getDiabetesDuration,
    getUnlockedAchievements,
    getRecentAchievements,
    getAchievementsByCategory,
    getProfileCompletion,
    getHealthScore,
  };
};
