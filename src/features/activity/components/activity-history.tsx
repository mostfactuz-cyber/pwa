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
  Row,
  Col,
} from "antd";
import { DeleteOutlined, CalendarOutlined } from "@ant-design/icons";
import { useActivityMockData } from "../hooks/use-activity-mock-data";
import { ACTIVITY_TYPES } from "../types";
import type { Activity } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

export const ActivityHistory: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(
    null
  );
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const { activities, deleteActivity } = useActivityMockData();

  const getFilteredActivities = () => {
    let filtered = activities;

    if (dateRange) {
      const [start, end] = dateRange;
      filtered = filtered.filter((activity) => {
        const activityDate = dayjs(activity.completedAt);
        return activityDate.isAfter(start) && activityDate.isBefore(end);
      });
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((activity) => activity.type === typeFilter);
    }

    return filtered.sort(
      (a, b) => dayjs(b.completedAt).valueOf() - dayjs(a.completedAt).valueOf()
    );
  };

  const handleDelete = (id: string) => {
    deleteActivity(id);
  };

  const getActivityTypeData = (type: string) => {
    return ACTIVITY_TYPES.find((t) => t.value === type) || ACTIVITY_TYPES[0];
  };

  const columns = [
    {
      title: "Дата",
      dataIndex: "completedAt",
      key: "completedAt",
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
      title: "Активность",
      dataIndex: "type",
      key: "type",
      width: 120,
      render: (type: string) => {
        const activityType = getActivityTypeData(type);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "16px" }}>{activityType.icon}</span>
            <div>
              <div style={{ fontSize: "12px", fontWeight: 500 }}>
                {activityType.label}
              </div>
              <div style={{ fontSize: "10px", color: "#666" }}>
                {activityType.description}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Длительность",
      dataIndex: "duration",
      key: "duration",
      width: 100,
      render: (duration: number) => (
        <Tag color="blue" style={{ fontSize: "11px" }}>
          {duration} мин
        </Tag>
      ),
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
      render: (_: any, record: Activity) => (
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

  const filteredActivities = getFilteredActivities();

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title level={3} style={{ marginBottom: "16px", fontSize: "18px" }}>
          📑 История активности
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
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: "100%" }}
                placeholder="Тип активности"
              >
                <Option value="all">Все типы</Option>
                {ACTIVITY_TYPES.map((type) => (
                  <Option key={type.value} value={type.value}>
                    <span style={{ marginRight: "8px" }}>{type.icon}</span>
                    {type.label}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
        </div>

        {filteredActivities.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <CalendarOutlined style={{ fontSize: "48px", color: "#d9d9d9" }} />
            <div style={{ marginTop: "16px" }}>
              <Text type="secondary">Нет записей за выбранный период</Text>
            </div>
          </div>
        ) : (
          <Table
            dataSource={filteredActivities}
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
