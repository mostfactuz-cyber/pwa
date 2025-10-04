import React, { useState } from "react";
import {
  Card,
  Button,
  Typography,
  message,
  Row,
  Col,
  Modal,
  Form,
  Select,
  Input,
} from "antd";
import { CheckOutlined, PlusOutlined } from "@ant-design/icons";
import { useActivityMockData } from "../hooks/use-activity-mock-data";
import { ACTIVITY_TYPES, DURATION_OPTIONS } from "../types";

const { Title, Text } = Typography;
const { Option } = Select;

export const ActivityQuickAdd: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const { addActivity, getTodayActivities } = useActivityMockData();

  const todayActivities = getTodayActivities();
  const completedTypes = todayActivities.map(a => a.type);

  const handleQuickAdd = (type: string) => {
    const activityType = ACTIVITY_TYPES.find(t => t.value === type);
    if (!activityType) return;

    addActivity({
      type: type as any,
      duration: activityType.defaultDuration,
    });

    message.success(`✅ ${activityType.label} добавлено!`);
  };

  const handleCustomAdd = (values: any) => {
    addActivity({
      type: values.type,
      duration: values.duration,
      notes: values.notes,
    });

    message.success("✅ Активность добавлена!");
    setModalVisible(false);
    form.resetFields();
  };

  const getActivityTypeData = (type: string) => {
    return ACTIVITY_TYPES.find(t => t.value === type) || ACTIVITY_TYPES[0];
  };

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title
          level={3}
          style={{
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "18px",
          }}
        >
          ✅ Активность сегодня
        </Title>

        <div style={{ marginBottom: "16px" }}>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            Выберите активность, которую вы выполнили:
          </Text>
        </div>

        <Row gutter={[8, 8]}>
        {ACTIVITY_TYPES.map((activity) => {
          const isCompleted = completedTypes.includes(activity.value);
          
          return (
              <Col key={activity.value} xs={12} sm={8} md={6}>
                <Button
                  type={isCompleted ? "primary" : "default"}
                  size="large"
                  onClick={() => handleQuickAdd(activity.value)}
                  disabled={isCompleted}
                  style={{
                    width: "100%",
                    height: "80px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                    backgroundColor: isCompleted ? activity.color : undefined,
                    borderColor: isCompleted ? activity.color : undefined,
                    color: isCompleted ? "#fff" : undefined,
                  }}
                >
                  {isCompleted ? (
                    <CheckOutlined style={{ fontSize: "24px" }} />
                  ) : (
                    <span style={{ fontSize: "24px" }}>{activity.icon}</span>
                  )}
                  <div style={{ fontSize: "12px", fontWeight: 500 }}>
                    {activity.label}
                  </div>
                  {isCompleted && (
                    <div style={{ fontSize: "10px", opacity: 0.8 }}>
                      Выполнено
                    </div>
                  )}
                </Button>
              </Col>
            );
          })}
        </Row>

        <div style={{ marginTop: "16px", textAlign: "center" }}>
          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={() => setModalVisible(true)}
            size="large"
            style={{ width: "100%" }}
          >
            Добавить с настройками
          </Button>
        </div>

        {todayActivities.length > 0 && (
          <div style={{ marginTop: "16px" }}>
            <Text strong style={{ fontSize: "14px" }}>
              Выполнено сегодня:
            </Text>
            <div style={{ marginTop: "8px" }}>
              {todayActivities.map((activity) => {
                const activityType = getActivityTypeData(activity.type);
                return (
                  <div
                    key={activity.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "4px 0",
                      fontSize: "12px",
                    }}
                  >
                    <span>{activityType.icon}</span>
                    <span>{activityType.label}</span>
                    <span style={{ color: "#666" }}>
                      {activity.duration} мин
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: "16px",
            padding: "12px",
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <Text type="secondary" style={{ fontSize: "12px" }}>
            💡 <strong>Совет:</strong> Регулярная физическая активность помогает контролировать уровень сахара в крови.
            Даже 15-30 минут в день приносят пользу!
          </Text>
        </div>
      </Card>

      {/* Custom Activity Modal */}
      <Modal
        title="Добавить активность"
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCustomAdd}
          initialValues={{
            duration: 30,
          }}
        >
          <Form.Item
            name="type"
            label="Тип активности"
            rules={[{ required: true, message: "Выберите тип активности" }]}
          >
            <Select
              placeholder="Выберите активность"
            >
              {ACTIVITY_TYPES.map((type) => (
                <Option key={type.value} value={type.value}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>{type.icon}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>{type.label}</div>
                      <div style={{ fontSize: "12px", color: "#666" }}>
                        {type.description}
                      </div>
                    </div>
                  </div>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="duration"
            label="Длительность"
            rules={[{ required: true, message: "Выберите длительность" }]}
          >
            <Select placeholder="Выберите длительность">
              {DURATION_OPTIONS.map((option) => (
                <Option key={option.value} value={option.value}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>{option.icon}</span>
                    <span>{option.label}</span>
                  </div>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="notes" label="Примечания (необязательно)">
            <Input.TextArea
              placeholder="Дополнительная информация..."
              rows={3}
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: "flex", gap: "8px" }}>
              <Button type="primary" htmlType="submit" style={{ flex: 1 }}>
                Добавить
              </Button>
              <Button onClick={() => setModalVisible(false)} style={{ flex: 1 }}>
                Отмена
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
