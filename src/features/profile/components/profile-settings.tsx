import React from "react";
import {
  Card,
  Typography,
  message,
  Form,
  Switch,
  Select,
  Row,
  Col,
  Divider,
  Space,
  Button,
} from "antd";
import {
  BellOutlined,
  SettingOutlined,
  EyeOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import { useProfileMockData } from "../hooks/use-profile-mock-data";
import { LANGUAGE_OPTIONS, THEME_OPTIONS } from "../types";

const { Title, Text } = Typography;
const { Option } = Select;

export const ProfileSettings: React.FC = () => {
  const [form] = Form.useForm();
  const { settings, updateSettings } = useProfileMockData();

  const handleSave = async (values: any) => {
    try {
      updateSettings(values);
      message.success("Настройки сохранены!");
    } catch (error) {
      message.error("Ошибка при сохранении настроек");
    }
  };

  const handleReset = () => {
    form.resetFields();
    message.info("Настройки сброшены");
  };

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title level={3} style={{ marginBottom: "24px", fontSize: "18px" }}>
          ⚙️ Настройки
        </Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={settings}
        >
          {/* Notifications */}
          <Card size="small" style={{ marginBottom: "16px" }}>
            <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
              <BellOutlined style={{ marginRight: "8px" }} />
              Уведомления
            </Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["notifications", "medicine"]}
                  label="Лекарства"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["notifications", "sugar"]}
                  label="Измерение сахара"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["notifications", "eating"]}
                  label="Приём пищи"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["notifications", "activity"]}
                  label="Активность"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["notifications", "mood"]}
                  label="Настроение"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Reminders */}
          <Card size="small" style={{ marginBottom: "16px" }}>
            <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
              <SettingOutlined style={{ marginRight: "8px" }} />
              Напоминания
            </Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["reminders", "medicine"]}
                  label="Напоминания о лекарствах"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["reminders", "sugar"]}
                  label="Напоминания об измерении сахара"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["reminders", "eating"]}
                  label="Напоминания о приёме пищи"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["reminders", "activity"]}
                  label="Напоминания об активности"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Privacy */}
          <Card size="small" style={{ marginBottom: "16px" }}>
            <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
              <EyeOutlined style={{ marginRight: "8px" }} />
              Конфиденциальность
            </Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["privacy", "shareWithFamily"]}
                  label="Делиться с семьёй"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["privacy", "shareWithDoctor"]}
                  label="Делиться с врачом"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["privacy", "shareStatistics"]}
                  label="Делиться статистикой"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Units */}
          <Card size="small" style={{ marginBottom: "16px" }}>
            <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
              <SettingOutlined style={{ marginRight: "8px" }} />
              Единицы измерения
            </Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["units", "sugar"]}
                  label="Единицы измерения сахара"
                >
                  <Select>
                    <Option value="mmol/l">ммоль/л</Option>
                    <Option value="mg/dl">мг/дл</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name={["units", "temperature"]}
                  label="Единицы измерения температуры"
                >
                  <Select>
                    <Option value="celsius">Цельсий (°C)</Option>
                    <Option value="fahrenheit">Фаренгейт (°F)</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Language & Theme */}
          <Card size="small" style={{ marginBottom: "16px" }}>
            <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
              <GlobalOutlined style={{ marginRight: "8px" }} />
              Интерфейс
            </Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="language"
                  label="Язык"
                >
                  <Select>
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <Option key={lang.value} value={lang.value}>
                        <span style={{ marginRight: "8px" }}>{lang.flag}</span>
                        {lang.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="theme"
                  label="Тема"
                >
                  <Select>
                    {THEME_OPTIONS.map((theme) => (
                      <Option key={theme.value} value={theme.value}>
                        <span style={{ marginRight: "8px" }}>{theme.icon}</span>
                        {theme.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Divider />

          <div style={{ textAlign: "center" }}>
            <Space>
              <Button type="primary" htmlType="submit" size="large">
                Сохранить настройки
              </Button>
              <Button onClick={handleReset} size="large">
                Сбросить
              </Button>
            </Space>
          </div>
        </Form>

        {/* Additional Info */}
        <div
          style={{
            marginTop: "24px",
            padding: "12px",
            backgroundColor: "#f0f9ff",
            border: "1px solid #91d5ff",
            borderRadius: "8px",
          }}
        >
          <Text style={{ fontSize: "12px", color: "#1890ff" }}>
            💡 <strong>Совет:</strong> Настройте уведомления и напоминания для лучшего контроля диабета. 
            Регулярные напоминания помогут не забывать о важных процедурах.
          </Text>
        </div>
      </Card>
    </div>
  );
};
