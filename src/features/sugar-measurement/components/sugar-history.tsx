import React, { useState } from "react";
import {
  Card,
  Table,
  Tag,
  Typography,
  Button,
  Space,
  DatePicker,
  Select,
  Tooltip,
} from "antd";
import { DeleteOutlined, CalendarOutlined } from "@ant-design/icons";
import { useSugarMockData } from "../hooks/use-sugar-mock-data";
import type { SugarMeasurement } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const TIME_OF_DAY_LABELS = {
  morning: "🕗 Утро",
  before_meal: "🕛 Перед едой",
  after_meal: "🕖 После еды",
  night: "🌙 На ночь",
};

export const SugarHistory: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(
    null
  );
  const [timeFilter, setTimeFilter] = useState<string>("all");
  const { measurements, deleteMeasurement, getSugarRange } = useSugarMockData();

  const getFilteredMeasurements = () => {
    let filtered = measurements;

    if (dateRange) {
      const [start, end] = dateRange;
      filtered = filtered.filter((measurement) => {
        const measurementDate = dayjs(measurement.measuredAt);
        return measurementDate.isAfter(start) && measurementDate.isBefore(end);
      });
    }

    if (timeFilter !== "all") {
      filtered = filtered.filter(
        (measurement) => measurement.timeOfDay === timeFilter
      );
    }

    return filtered.sort(
      (a, b) => dayjs(b.measuredAt).valueOf() - dayjs(a.measuredAt).valueOf()
    );
  };

  const handleDelete = (id: string) => {
    deleteMeasurement(id);
  };

  const columns = [
    {
      title: "Дата и время",
      dataIndex: "measuredAt",
      key: "measuredAt",
      width: 120,
      render: (date: string) => (
        <div>
          <div style={{ fontSize: "12px", fontWeight: 500 }}>
            {dayjs(date).format("DD.MM.YYYY")}
          </div>
          <div style={{ fontSize: "11px", color: "#666" }}>
            {dayjs(date).format("HH:mm")}
          </div>
        </div>
      ),
    },
    {
      title: "Показатель",
      dataIndex: "value",
      key: "value",
      width: 100,
      render: (value: number, record: SugarMeasurement) => {
        const range = getSugarRange(value);
        return (
          <div style={{ textAlign: "center" }}>
            <div
              style={{ fontSize: "16px", fontWeight: 600, color: range.color }}
            >
              {value}
            </div>
            <div style={{ fontSize: "10px", color: "#666" }}>{record.unit}</div>
          </div>
        );
      },
    },
    {
      title: "Время суток",
      dataIndex: "timeOfDay",
      key: "timeOfDay",
      width: 100,
      render: (timeOfDay: string) => (
        <Tag color="blue" style={{ fontSize: "11px" }}>
          {TIME_OF_DAY_LABELS[timeOfDay as keyof typeof TIME_OF_DAY_LABELS]}
        </Tag>
      ),
    },
    {
      title: "Статус",
      key: "status",
      width: 100,
      render: (_: any, record: SugarMeasurement) => {
        const range = getSugarRange(record.value);
        return (
          <Tag color={range.color} style={{ fontSize: "11px" }}>
            {range.label}
          </Tag>
        );
      },
    },
    {
      title: "Примечания",
      dataIndex: "notes",
      key: "notes",
      render: (notes: string) => (
        <Text type="secondary" style={{ fontSize: "11px" }}>
          {notes || "-"}
        </Text>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      width: 80,
      render: (_: any, record: SugarMeasurement) => (
        <Space>
          <Tooltip title="Удалить">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record.id)}
              size="small"
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const filteredMeasurements = getFilteredMeasurements();

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title level={3} style={{ marginBottom: "16px", fontSize: "18px" }}>
          📊 История измерений
        </Title>

        <div
          style={{
            marginBottom: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <RangePicker
              value={dateRange}
              onChange={(dates) =>
                setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)
              }
              style={{ flex: 1, minWidth: "200px" }}
              placeholder={["Начальная дата", "Конечная дата"]}
            />
            <Select
              value={timeFilter}
              onChange={setTimeFilter}
              style={{ width: "150px" }}
              placeholder="Время суток"
            >
              <Option value="all">Все время</Option>
              <Option value="morning">🕗 Утро</Option>
              <Option value="before_meal">🕛 Перед едой</Option>
              <Option value="after_meal">🕖 После еды</Option>
              <Option value="night">🌙 На ночь</Option>
            </Select>
          </div>
        </div>

        {filteredMeasurements.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <CalendarOutlined style={{ fontSize: "48px", color: "#d9d9d9" }} />
            <div style={{ marginTop: "16px" }}>
              <Text type="secondary">Нет данных за выбранный период</Text>
            </div>
          </div>
        ) : (
          <Table
            dataSource={filteredMeasurements}
            columns={columns}
            pagination={{
              pageSize: 10,
              showSizeChanger: false,
              showQuickJumper: false,
              showTotal: (total) => `Всего: ${total}`,
            }}
            size="small"
            scroll={{ x: 600 }}
            rowKey="id"
          />
        )}
      </Card>
    </div>
  );
};
