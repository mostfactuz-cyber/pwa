import React from "react";
import { Card, Button, Space, Typography, message, Tag } from "antd";
import {
  CheckOutlined,
  CloseOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useMockData } from "../hooks/use-mock-data";
import type { MedicineIntake } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const getPeriodIcon = (period: string) => {
  switch (period) {
    case "morning":
      return "🌅";
    case "afternoon":
      return "☀️";
    case "evening":
      return "🌙";
    default:
      return "💊";
  }
};

const getPeriodLabel = (period: string) => {
  switch (period) {
    case "morning":
      return "Утро";
    case "afternoon":
      return "День";
    case "evening":
      return "Вечер";
    default:
      return period;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "taken":
      return "success";
    case "skipped":
      return "error";
    case "missed":
      return "error";
    default:
      return "default";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "taken":
      return <CheckOutlined />;
    case "skipped":
      return <CloseOutlined />;
    case "missed":
      return <CloseOutlined />;
    default:
      return <ClockCircleOutlined />;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "taken":
      return "Принял";
    case "skipped":
      return "Пропустил";
    case "missed":
      return "Пропустил";
    default:
      return "Ожидает";
  }
};

interface CalendarViewProps {
  date?: string;
}

export const CalendarView: React.FC<CalendarViewProps> = () => {
  const { intakes, markIntake } = useMockData();

  const handleMarkIntake = (intakeId: string, status: "taken" | "skipped") => {
    markIntake(intakeId, status);
    message.success(
      status === "taken"
        ? "Лекарство отмечено как принятое"
        : "Лекарство отмечено как пропущенное"
    );
  };

  const groupIntakesByPeriod = (intakes: MedicineIntake[]) => {
    const grouped: { [key: string]: MedicineIntake[] } = {
      morning: [],
      afternoon: [],
      evening: [],
    };

    intakes.forEach((intake) => {
      const period = intake.schedule.period;
      if (grouped[period]) {
        grouped[period].push(intake);
      }
    });

    // Sort by time within each period
    Object.keys(grouped).forEach((period) => {
      grouped[period].sort((a, b) =>
        a.schedule.time.localeCompare(b.schedule.time)
      );
    });

    return grouped;
  };

  if (!intakes || intakes.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <Text type="secondary">На сегодня лекарств не запланировано</Text>
      </div>
    );
  }

  const groupedIntakes = groupIntakesByPeriod(intakes);
  const today = dayjs().format("D MMMM");

  return (
    <div style={{ padding: "8px" }}>
      <Title
        level={3}
        style={{ textAlign: "center", marginBottom: "16px", fontSize: "18px" }}
      >
        Сегодня ({today})
      </Title>

      {Object.entries(groupedIntakes).map(([period, periodIntakes]) => {
        if (periodIntakes.length === 0) return null;

        return (
          <Card
            key={period}
            style={{ marginBottom: "12px" }}
            title={
              <Space>
                <span style={{ fontSize: "18px" }}>
                  {getPeriodIcon(period)}
                </span>
                <span style={{ fontSize: "16px" }}>
                  {getPeriodLabel(period)}
                </span>
              </Space>
            }
          >
            {periodIntakes.map((intake) => (
              <Card
                key={intake.id}
                size="small"
                style={{ marginBottom: "8px" }}
                bodyStyle={{ padding: "8px" }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                        marginBottom: "8px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <Text
                          strong
                          style={{ fontSize: "14px", lineHeight: "1.2" }}
                        >
                          {intake.schedule.medicine?.name ||
                            "Неизвестное лекарство"}
                        </Text>
                        <Tag
                          color={getStatusColor(intake.status)}
                          icon={getStatusIcon(intake.status)}
                          style={{ fontSize: "11px" }}
                        >
                          {getStatusText(intake.status)}
                        </Tag>
                      </div>
                      <Text type="secondary" style={{ fontSize: "12px" }}>
                        {intake.schedule.time} •{" "}
                        {intake.schedule.medicine?.dosage || 0}{" "}
                        {intake.schedule.medicine?.unit || ""}
                      </Text>
                      {intake.schedule.medicine?.description && (
                        <div style={{ marginTop: "4px" }}>
                          <Text type="secondary" style={{ fontSize: "11px" }}>
                            {intake.schedule.medicine.description}
                          </Text>
                        </div>
                      )}
                    </div>
                  </div>

                  {intake.status === "pending" && (
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        justifyContent: "stretch",
                      }}
                    >
                      <Button
                        type="primary"
                        icon={<CheckOutlined />}
                        onClick={() => handleMarkIntake(intake.id, "taken")}
                        style={{
                          backgroundColor: "#52c41a",
                          borderColor: "#52c41a",
                          flex: 1,
                          fontSize: "12px",
                          height: "36px",
                        }}
                      >
                        Принял
                      </Button>
                      <Button
                        icon={<CloseOutlined />}
                        onClick={() => handleMarkIntake(intake.id, "skipped")}
                        style={{
                          flex: 1,
                          fontSize: "12px",
                          height: "36px",
                        }}
                      >
                        Пропустил
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </Card>
        );
      })}
    </div>
  );
};
