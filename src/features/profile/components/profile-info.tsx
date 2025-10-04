import React, { useState } from "react";
import {
  Card,
  Button,
  Typography,
  message,
  Form,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Avatar,
  Space,
  Divider,
  Progress,
  Tag,
} from "antd";
import {
  EditOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  MedicineBoxOutlined,
  TeamOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import { useProfileMockData } from "../hooks/use-profile-mock-data";
import { DIABETES_TYPES, GENDER_OPTIONS } from "../types";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { Option } = Select;

export const ProfileInfo: React.FC = () => {
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();
  const {
    profile,
    updateProfile,
    getAge,
    getDiabetesDuration,
    getProfileCompletion,
    getHealthScore,
  } = useProfileMockData();

  const handleEdit = () => {
    setEditing(true);
    form.setFieldsValue({
      ...profile,
      dateOfBirth: profile.dateOfBirth ? dayjs(profile.dateOfBirth) : null,
      diagnosisDate: profile.diagnosisDate ? dayjs(profile.diagnosisDate) : null,
    });
  };

  const handleSave = async (values: any) => {
    try {
      const updateData = {
        ...values,
        dateOfBirth: values.dateOfBirth?.format('YYYY-MM-DD'),
        diagnosisDate: values.diagnosisDate?.format('YYYY-MM-DD'),
      };
      
      updateProfile(updateData);
      message.success("Профиль обновлён!");
      setEditing(false);
    } catch (error) {
      message.error("Ошибка при обновлении профиля");
    }
  };

  const handleCancel = () => {
    setEditing(false);
    form.resetFields();
  };

  const getDiabetesTypeInfo = (type: string) => {
    return DIABETES_TYPES.find(t => t.value === type) || DIABETES_TYPES[0];
  };

  const getGenderInfo = (gender: string) => {
    return GENDER_OPTIONS.find(g => g.value === gender) || GENDER_OPTIONS[0];
  };

  const profileCompletion = getProfileCompletion();
  const healthScore = getHealthScore();

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <Avatar
            size={80}
            icon={<UserOutlined />}
            style={{ backgroundColor: "#1890ff", marginBottom: "16px" }}
          />
          <Title level={3} style={{ margin: 0, fontSize: "20px" }}>
            {profile.fullName}
          </Title>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            {getAge()} лет • {getDiabetesDuration()} лет с диабетом
          </Text>
        </div>

        {/* Profile Completion & Health Score */}
        <Row gutter={[16, 16]} style={{ marginBottom: "24px" }}>
          <Col xs={24} sm={12}>
            <Card size="small" style={{ textAlign: "center" }}>
              <Text strong style={{ fontSize: "14px" }}>Заполненность профиля</Text>
              <div style={{ marginTop: "8px" }}>
                <Progress
                  percent={profileCompletion}
                  strokeColor={profileCompletion >= 80 ? "#52c41a" : profileCompletion >= 60 ? "#faad14" : "#ff4d4f"}
                  size="small"
                />
                <Text type="secondary" style={{ fontSize: "12px" }}>
                  {profileCompletion}%
                </Text>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12}>
            <Card size="small" style={{ textAlign: "center" }}>
              <Text strong style={{ fontSize: "14px" }}>Индекс здоровья</Text>
              <div style={{ marginTop: "8px" }}>
                <Progress
                  percent={healthScore}
                  strokeColor={healthScore >= 80 ? "#52c41a" : healthScore >= 60 ? "#faad14" : "#ff4d4f"}
                  size="small"
                />
                <Text type="secondary" style={{ fontSize: "12px" }}>
                  {healthScore}/100
                </Text>
              </div>
            </Card>
          </Col>
        </Row>

        {editing ? (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSave}
            initialValues={profile}
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="fullName"
                  label="Полное имя"
                  rules={[{ required: true, message: "Введите полное имя" }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: "Введите email" },
                    { type: "email", message: "Неверный формат email" },
                  ]}
                >
                  <Input prefix={<MailOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="phone"
                  label="Телефон"
                  rules={[{ required: true, message: "Введите телефон" }]}
                >
                  <Input prefix={<PhoneOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="dateOfBirth"
                  label="Дата рождения"
                  rules={[{ required: true, message: "Выберите дату рождения" }]}
                >
                  <DatePicker style={{ width: "100%" }} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="gender"
                  label="Пол"
                  rules={[{ required: true, message: "Выберите пол" }]}
                >
                  <Select>
                    {GENDER_OPTIONS.map((gender) => (
                      <Option key={gender.value} value={gender.value}>
                        <span style={{ marginRight: "8px" }}>{gender.icon}</span>
                        {gender.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="diabetesType"
                  label="Тип диабета"
                  rules={[{ required: true, message: "Выберите тип диабета" }]}
                >
                  <Select>
                    {DIABETES_TYPES.map((type) => (
                      <Option key={type.value} value={type.value}>
                        <div>
                          <div style={{ fontWeight: 500 }}>{type.label}</div>
                          <div style={{ fontSize: "12px", color: "#666" }}>
                            {type.description}
                          </div>
                        </div>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="diagnosisDate"
              label="Дата постановки диагноза"
              rules={[{ required: true, message: "Выберите дату диагноза" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Divider />

            <Title level={4} style={{ fontSize: "16px" }}>Медицинская информация</Title>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="doctorName"
                  label="ФИО врача"
                  rules={[{ required: true, message: "Введите ФИО врача" }]}
                >
                  <Input prefix={<MedicineBoxOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="doctorPhone"
                  label="Телефон врача"
                  rules={[{ required: true, message: "Введите телефон врача" }]}
                >
                  <Input prefix={<PhoneOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="emergencyContact"
                  label="Экстренный контакт"
                  rules={[{ required: true, message: "Введите экстренный контакт" }]}
                >
                  <Input prefix={<TeamOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="emergencyPhone"
                  label="Телефон экстренного контакта"
                  rules={[{ required: true, message: "Введите телефон экстренного контакта" }]}
                >
                  <Input prefix={<SafetyOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <div style={{ textAlign: "center", marginTop: "24px" }}>
              <Space>
                <Button type="primary" htmlType="submit">
                  Сохранить
                </Button>
                <Button onClick={handleCancel}>
                  Отмена
                </Button>
              </Space>
            </div>
          </Form>
        ) : (
          <div>
            <div style={{ marginBottom: "24px" }}>
              <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
                Личная информация
              </Title>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Полное имя</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.fullName}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Email</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.email}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Телефон</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.phone}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Дата рождения</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>
                      {dayjs(profile.dateOfBirth).format("DD.MM.YYYY")} ({getAge()} лет)
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Пол</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>
                      {getGenderInfo(profile.gender).icon} {getGenderInfo(profile.gender).label}
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Тип диабета</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>
                      <Tag color={getDiabetesTypeInfo(profile.diabetesType).color}>
                        {getDiabetesTypeInfo(profile.diabetesType).label}
                      </Tag>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            <Divider />

            <div style={{ marginBottom: "24px" }}>
              <Title level={4} style={{ fontSize: "16px", marginBottom: "16px" }}>
                Медицинская информация
              </Title>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>ФИО врача</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.doctorName}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Телефон врача</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.doctorPhone}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Экстренный контакт</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.emergencyContact}</div>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Телефон экстренного контакта</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>{profile.emergencyPhone}</div>
                  </div>
                </Col>
                <Col xs={24}>
                  <div style={{ marginBottom: "12px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>Дата постановки диагноза</Text>
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>
                      {dayjs(profile.diagnosisDate).format("DD.MM.YYYY")} ({getDiabetesDuration()} лет назад)
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            <div style={{ textAlign: "center" }}>
              <Button
                type="primary"
                icon={<EditOutlined />}
                onClick={handleEdit}
                size="large"
              >
                Редактировать профиль
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
