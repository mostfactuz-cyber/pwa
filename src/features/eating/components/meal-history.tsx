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
import { useEatingMockData } from "../hooks/use-eating-mock-data";
import { MEAL_TYPES } from "../types";
import type { Meal } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

export const MealHistory: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(
    null
  );
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const { meals, deleteMeal } = useEatingMockData();

  const getFilteredMeals = () => {
    let filtered = meals;

    if (dateRange) {
      const [start, end] = dateRange;
      filtered = filtered.filter((meal) => {
        const mealDate = dayjs(meal.eatenAt);
        return mealDate.isAfter(start) && mealDate.isBefore(end);
      });
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((meal) => meal.type === typeFilter);
    }

    return filtered.sort(
      (a, b) => dayjs(b.eatenAt).valueOf() - dayjs(a.eatenAt).valueOf()
    );
  };

  const handleDelete = (id: string) => {
    deleteMeal(id);
  };

  const getMealTypeData = (type: string) => {
    return MEAL_TYPES.find((t) => t.value === type) || MEAL_TYPES[0];
  };

  const columns = [
    {
      title: "Время",
      dataIndex: "eatenAt",
      key: "eatenAt",
      width: 100,
      render: (date: string) => (
        <div>
          <div style={{ fontSize: "12px", fontWeight: 500 }}>
            {dayjs(date).format("HH:mm")}
          </div>
          <div style={{ fontSize: "11px", color: "#666" }}>
            {dayjs(date).format("DD.MM")}
          </div>
        </div>
      ),
    },
    {
      title: "Тип",
      dataIndex: "type",
      key: "type",
      width: 80,
      render: (type: string) => {
        const mealType = getMealTypeData(type);
        return (
          <Tag color={mealType.color} style={{ fontSize: "11px" }}>
            <span style={{ marginRight: "4px" }}>{mealType.icon}</span>
            {mealType.label}
          </Tag>
        );
      },
    },
    {
      title: "Описание",
      dataIndex: "description",
      key: "description",
      render: (description: string) => (
        <Text style={{ fontSize: "13px" }}>{description}</Text>
      ),
    },
    {
      title: "Порция",
      dataIndex: "portionSize",
      key: "portionSize",
      width: 80,
      render: (portionSize: string) => {
        if (!portionSize) return "-";
        const sizeLabels = {
          small: "Маленькая",
          medium: "Средняя",
          large: "Большая",
        };
        return (
          <Text style={{ fontSize: "11px" }}>
            {sizeLabels[portionSize as keyof typeof sizeLabels] || portionSize}
          </Text>
        );
      },
    },
    {
      title: "Калории",
      dataIndex: "calories",
      key: "calories",
      width: 80,
      render: (calories: number) => (
        <Text style={{ fontSize: "12px", fontWeight: 500 }}>
          {calories ? `${calories} ккал` : "-"}
        </Text>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      width: 80,
      render: (_: any, record: Meal) => (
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

  const filteredMeals = getFilteredMeals();

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title level={3} style={{ marginBottom: "16px", fontSize: "18px" }}>
          📑 История приёмов пищи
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
                placeholder="Тип приёма пищи"
              >
                <Option value="all">Все типы</Option>
                {MEAL_TYPES.map((type) => (
                  <Option key={type.value} value={type.value}>
                    <span style={{ marginRight: "8px" }}>{type.icon}</span>
                    {type.label}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
        </div>

        {filteredMeals.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <CalendarOutlined style={{ fontSize: "48px", color: "#d9d9d9" }} />
            <div style={{ marginTop: "16px" }}>
              <Text type="secondary">Нет записей за выбранный период</Text>
            </div>
          </div>
        ) : (
          <Table
            dataSource={filteredMeals}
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
