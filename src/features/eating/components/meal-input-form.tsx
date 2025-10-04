import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Select,
  Button,
  Typography,
  message,
  Divider,
  Row,
  Col,
  InputNumber,
} from "antd";
import { PlusOutlined, SoundOutlined } from "@ant-design/icons";
import { useEatingMockData } from "../hooks/use-eating-mock-data";
import { MEAL_TYPES, FOOD_CATEGORIES, PORTION_SIZES } from "../types";

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const MealInputForm: React.FC = () => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addMeal } = useEatingMockData();

  const handleSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      addMeal({
        type: values.type,
        description: values.description,
        portionSize: values.portionSize,
        calories: values.calories,
        carbohydrates: values.carbohydrates,
        notes: values.notes,
      });

      message.success("✅ Отлично! Запись о приёме пищи сохранена");
      form.resetFields();
    } catch (error) {
      message.error("Ошибка при сохранении данных");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVoiceInput = () => {
    message.info("🎤 Голосовой ввод будет доступен в следующей версии");
  };

  const handleCategoryClick = (category: any) => {
    const currentDescription = form.getFieldValue("description") || "";
    const newDescription = currentDescription 
      ? `${currentDescription}, ${category.name.toLowerCase()}`
      : category.name.toLowerCase();
    form.setFieldsValue({ description: newDescription });
  };

  const handleFoodClick = (food: string) => {
    const currentDescription = form.getFieldValue("description") || "";
    const newDescription = currentDescription 
      ? `${currentDescription}, ${food}`
      : food;
    form.setFieldsValue({ description: newDescription });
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
          🍽️ Приём пищи
        </Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            type: "breakfast",
          }}
        >
          {/* Meal Type Selection */}
          <Form.Item
            name="type"
            label="Тип приёма пищи"
            rules={[{ required: true, message: "Выберите тип приёма пищи" }]}
          >
            <Select
              size="large"
              style={{ height: "48px" }}
            >
              {MEAL_TYPES.map((type) => (
                <Option key={type.value} value={type.value}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: "16px" }}>{type.icon}</span>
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

          {/* Description Input */}
          <Form.Item
            name="description"
            label={
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Text strong style={{ fontSize: "16px" }}>
                  Что вы ели?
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
              { required: true, message: "Опишите, что вы ели" },
              { min: 3, message: "Минимум 3 символа" },
            ]}
          >
            <TextArea
              placeholder="Например: Гречка с курицей, салат из помидоров"
              rows={3}
              style={{ fontSize: "16px" }}
            />
          </Form.Item>

          {/* Quick Food Categories */}
          <div style={{ marginBottom: "16px" }}>
            <Text strong style={{ fontSize: "14px", marginBottom: "8px", display: "block" }}>
              Быстрый выбор продуктов:
            </Text>
            <Row gutter={[8, 8]}>
              {FOOD_CATEGORIES.map((category) => (
                <Col key={category.id} xs={12} sm={8} md={6}>
                  <Button
                    type="dashed"
                    size="small"
                    onClick={() => handleCategoryClick(category)}
                    style={{
                      width: "100%",
                      height: "40px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "2px",
                    }}
                  >
                    <span style={{ fontSize: "16px" }}>{category.icon}</span>
                    <span style={{ fontSize: "10px" }}>{category.name}</span>
                  </Button>
                </Col>
              ))}
            </Row>
          </div>

          {/* Common Foods */}
          <div style={{ marginBottom: "16px" }}>
            <Text strong style={{ fontSize: "14px", marginBottom: "8px", display: "block" }}>
              Популярные продукты:
            </Text>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {FOOD_CATEGORIES.flatMap(category => 
                category.commonFoods.slice(0, 2).map(food => (
                  <Button
                    key={food}
                    type="text"
                    size="small"
                    onClick={() => handleFoodClick(food)}
                    style={{ fontSize: "11px", height: "28px" }}
                  >
                    {food}
                  </Button>
                ))
              )}
            </div>
          </div>

          <Divider />

          {/* Optional Details */}
          <Title level={4} style={{ fontSize: "16px", marginBottom: "12px" }}>
            Дополнительная информация (необязательно)
          </Title>

          <Row gutter={[8, 8]}>
            <Col xs={24} sm={12}>
              <Form.Item name="portionSize" label="Размер порции">
                <Select placeholder="Выберите размер">
                  {PORTION_SIZES.map((size) => (
                    <Option key={size.value} value={size.value}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span>{size.icon}</span>
                        <div>
                          <div style={{ fontWeight: 500 }}>{size.label}</div>
                          <div style={{ fontSize: "11px", color: "#666" }}>
                            {size.description}
                          </div>
                        </div>
                      </div>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="calories" label="Калории (ккал)">
                <InputNumber
                  placeholder="Например: 450"
                  style={{ width: "100%" }}
                  min={0}
                  max={2000}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[8, 8]}>
            <Col xs={24} sm={12}>
              <Form.Item name="carbohydrates" label="Углеводы (г)">
                <InputNumber
                  placeholder="Например: 65"
                  style={{ width: "100%" }}
                  min={0}
                  max={500}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="notes" label="Примечания">
                <Input placeholder="Дополнительная информация" />
              </Form.Item>
            </Col>
          </Row>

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
              Сохранить запись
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
            💡 <strong>Совет:</strong> Регулярно отмечайте приёмы пищи для лучшего контроля сахара.
            Данные автоматически сохраняются с текущим временем.
          </Text>
        </div>
      </Card>
    </div>
  );
};
