import React, { useState } from "react";
import {
  Card,
  Table,
  Typography,
  Button,
  Space,
  DatePicker,
  Select,
  Tooltip,
  Row,
  Col,
} from "antd";
import { DeleteOutlined, CalendarOutlined } from "@ant-design/icons";
import { useMoodMockData } from "../hooks/use-mood-mock-data";
import { MOOD_OPTIONS } from "../types";
import type { Mood } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

export const MoodHistory: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(
    null
  );
  const [moodFilter, setMoodFilter] = useState<string>("all");
  const { moods, deleteMood } = useMoodMockData();

  const getFilteredMoods = () => {
    let filtered = moods;

    if (dateRange) {
      const [start, end] = dateRange;
      filtered = filtered.filter((mood) => {
        const moodDate = dayjs(mood.recordedAt);
        return moodDate.isAfter(start) && moodDate.isBefore(end);
      });
    }

    if (moodFilter !== "all") {
      filtered = filtered.filter((mood) => mood.mood === moodFilter);
    }

    return filtered.sort(
      (a, b) => dayjs(b.recordedAt).valueOf() - dayjs(a.recordedAt).valueOf()
    );
  };

  const handleDelete = (id: string) => {
    deleteMood(id);
  };

  const getMoodOption = (moodType: string) => {
    return MOOD_OPTIONS.find((option) => option.value === moodType) || MOOD_OPTIONS[0];
  };

  const columns = [
    {
      title: "Дата",
      dataIndex: "recordedAt",
      key: "recordedAt",
      width: 100,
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
      title: "Настроение",
      dataIndex: "mood",
      key: "mood",
      width: 120,
      render: (mood: string) => {
        const moodOption = getMoodOption(mood);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "24px" }}>{moodOption.emoji}</span>
            <div>
              <div style={{ fontSize: "12px", fontWeight: 500 }}>
                {moodOption.label}
              </div>
              <div style={{ fontSize: "10px", color: "#666" }}>
                {moodOption.description}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Комментарий",
      dataIndex: "comment",
      key: "comment",
      render: (comment: string) => (
        <Text type="secondary" style={{ fontSize: "11px" }}>
          {comment || "-"}
        </Text>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      width: 80,
      render: (_: any, record: Mood) => (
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

  const filteredMoods = getFilteredMoods();

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title level={3} style={{ marginBottom: "16px", fontSize: "18px" }}>
          📑 История настроения
        </Title>

        <div
          style={{
            marginBottom: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <Row gutter={[8, 8]}>
            <Col xs={24} sm={12}>
              <RangePicker
                value={dateRange}
                onChange={(dates) =>
                  setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)
                }
                style={{ width: "100%" }}
                placeholder={["Начальная дата", "Конечная дата"]}
              />
            </Col>
            <Col xs={24} sm={12}>
              <Select
                value={moodFilter}
                onChange={setMoodFilter}
                style={{ width: "100%" }}
                placeholder="Тип настроения"
              >
                <Option value="all">Все настроения</Option>
                {MOOD_OPTIONS.map((mood) => (
                  <Option key={mood.value} value={mood.value}>
                    <span style={{ marginRight: "8px" }}>{mood.emoji}</span>
                    {mood.label}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
        </div>

        {filteredMoods.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <CalendarOutlined style={{ fontSize: "48px", color: "#d9d9d9" }} />
            <div style={{ marginTop: "16px" }}>
              <Text type="secondary">Нет записей за выбранный период</Text>
            </div>
          </div>
        ) : (
          <Table
            dataSource={filteredMoods}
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
