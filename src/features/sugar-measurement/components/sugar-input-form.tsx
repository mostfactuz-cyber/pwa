import React, { useState } from "react";
import {
  Card,
  Form,
  InputNumber,
  Select,
  Button,
  Typography,
  message,
  Tag,
  Divider,
  Input,
} from "antd";
import { PlusOutlined, SoundOutlined } from "@ant-design/icons";
import { useSugarMockData } from "../hooks/use-sugar-mock-data";
import { TIME_OF_DAY_OPTIONS } from "../types";

const { Title, Text } = Typography;
const { Option } = Select;

export const SugarInputForm: React.FC = () => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addMeasurement, getSugarRange } = useSugarMockData();

  const handleSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      addMeasurement({
        value: values.value,
        unit: values.unit || "mmol/l",
        timeOfDay: values.timeOfDay,
        notes: values.notes,
      });

      const range = getSugarRange(values.value);
      message.success(`✅ Отлично! Данные сохранены. ${range.description}`);

      form.resetFields();
    } catch (error) {
      message.error("Ошибка при сохранении данных");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVoiceInput = () => {
    // Placeholder for voice input functionality
    message.info("🎤 Голосовой ввод будет доступен в следующей версии");
  };

  const getCurrentSugarRange = (value: number | null) => {
    if (!value) return null;
    return getSugarRange(value);
  };

  const currentValue = Form.useWatch("value", form);
  const currentRange = getCurrentSugarRange(currentValue);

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
          📥 Измерение сахара
        </Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            unit: "mmol/l",
            timeOfDay: "morning",
          }}
        >
          <Form.Item
            name="value"
            label={
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Text strong style={{ fontSize: "16px" }}>
                  Уровень сахара
                </Text>
                <Button
                  type="text"
                  icon={<SoundOutlined />}
                  onClick={handleVoiceInput}
                  style={{ fontSize: "12px" }}
                >
                  🎤 Голос
                </Button>
              </div>
            }
            rules={[
              { required: true, message: "Пожалуйста, введите уровень сахара" },
              {
                type: "number",
                min: 0.1,
                max: 50,
                message: "Значение должно быть от 0.1 до 50",
              },
            ]}
          >
            <InputNumber
              placeholder="Например: 7.2"
              style={{ width: "100%", fontSize: "18px", height: "48px" }}
              precision={1}
              step={0.1}
              min={0.1}
              max={50}
            />
          </Form.Item>

          {currentRange && (
            <div style={{ marginBottom: "16px", textAlign: "center" }}>
              <Tag
                color={currentRange.color}
                style={{ fontSize: "14px", padding: "4px 12px" }}
              >
                {currentRange.label}: {currentRange.description}
              </Tag>
            </div>
          )}

          <Form.Item
            name="unit"
            label="Единица измерения"
            rules={[{ required: true, message: "Выберите единицу измерения" }]}
          >
            <Select size="large" style={{ height: "48px" }}>
              <Option value="mmol/l">ммоль/л (mmol/l)</Option>
              <Option value="mg/dl">мг/дл (mg/dl)</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="timeOfDay"
            label="Время измерения"
            rules={[{ required: true, message: "Выберите время измерения" }]}
          >
            <Select size="large" style={{ height: "48px" }}>
              {TIME_OF_DAY_OPTIONS.map((option) => (
                <Option key={option.value} value={option.value}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: "16px" }}>{option.icon}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>{option.label}</div>
                      <div style={{ fontSize: "12px", color: "#666" }}>
                        {option.description}
                      </div>
                    </div>
                  </div>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="notes" label="Примечания (необязательно)">
            <Input.TextArea
              placeholder="Дополнительная информация..."
              rows={3}
              style={{ fontSize: "14px" }}
            />
          </Form.Item>

          <Divider />

          <div style={{ textAlign: "center" }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={isSubmitting}
              size="large"
              icon={<PlusOutlined />}
              style={{
                width: "100%",
                height: "56px",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              Сохранить измерение
            </Button>
          </div>
        </Form>

        <div
          style={{
            marginTop: "16px",
            padding: "12px",
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <Text type="secondary" style={{ fontSize: "12px" }}>
            💡 <strong>Совет:</strong> Измеряйте сахар регулярно в одно и то же
            время для точного контроля. Данные автоматически сохраняются с
            текущей датой и временем.
          </Text>
        </div>
      </Card>
    </div>
  );
};
