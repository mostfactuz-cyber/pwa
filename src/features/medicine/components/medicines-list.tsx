import { useState } from "react";
import {
  Card,
  Button,
  Space,
  Typography,
  message,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  List,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useMockData } from "../hooks/use-mock-data";
import type {
  Medicine,
  MedicineSchedule,
  CreateMedicineRequest,
  UpdateMedicineRequest,
  CreateScheduleRequest,
  UpdateScheduleRequest,
} from "../types";

const { Title, Text } = Typography;
const { Option } = Select;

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

const getPeriodColor = (period: string) => {
  switch (period) {
    case "morning":
      return "orange";
    case "afternoon":
      return "blue";
    case "evening":
      return "purple";
    default:
      return "default";
  }
};

const getDaysOfWeekLabel = (days: number[]) => {
  const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  return days.map((day) => dayNames[day]).join(", ");
};

export const MedicinesList: React.FC = () => {
  const [medicineModalVisible, setMedicineModalVisible] = useState(false);
  const [scheduleModalVisible, setScheduleModalVisible] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [editingSchedule, setEditingSchedule] =
    useState<MedicineSchedule | null>(null);

  const {
    medicines,
    schedules,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    addSchedule,
    updateSchedule,
    deleteSchedule,
  } = useMockData();

  const [medicineForm] = Form.useForm();
  const [scheduleForm] = Form.useForm();

  const handleCreateMedicine = (values: CreateMedicineRequest) => {
    addMedicine(values);
    message.success("Лекарство добавлено");
    setMedicineModalVisible(false);
    medicineForm.resetFields();
  };

  const handleUpdateMedicine = (values: UpdateMedicineRequest) => {
    if (!editingMedicine) return;

    updateMedicine(editingMedicine.id, values);
    message.success("Лекарство обновлено");
    setMedicineModalVisible(false);
    setEditingMedicine(null);
    medicineForm.resetFields();
  };

  const handleDeleteMedicine = (id: string) => {
    deleteMedicine(id);
    message.success("Лекарство удалено");
  };

  const handleCreateSchedule = (values: CreateScheduleRequest) => {
    addSchedule({
      ...values,
      isActive: values.isActive ?? true,
    });
    message.success("Расписание добавлено");
    setScheduleModalVisible(false);
    scheduleForm.resetFields();
  };

  const handleUpdateSchedule = (values: UpdateScheduleRequest) => {
    if (!editingSchedule) return;

    updateSchedule(editingSchedule.id, values);
    message.success("Расписание обновлено");
    setScheduleModalVisible(false);
    setEditingSchedule(null);
    scheduleForm.resetFields();
  };

  const handleDeleteSchedule = (id: string) => {
    deleteSchedule(id);
    message.success("Расписание удалено");
  };

  const openMedicineModal = (medicine?: Medicine) => {
    if (medicine) {
      setEditingMedicine(medicine);
      medicineForm.setFieldsValue(medicine);
    } else {
      setEditingMedicine(null);
      medicineForm.resetFields();
    }
    setMedicineModalVisible(true);
  };

  const openScheduleModal = (
    medicine: Medicine,
    schedule?: MedicineSchedule
  ) => {
    if (schedule) {
      setEditingSchedule(schedule);
      scheduleForm.setFieldsValue({
        ...schedule,
        medicineId: medicine.id,
      });
    } else {
      setEditingSchedule(null);
      scheduleForm.setFieldsValue({
        medicineId: medicine.id,
        time: "08:00",
        period: "morning",
        daysOfWeek: [1, 2, 3, 4, 5], // Monday to Friday
        isActive: true,
      });
    }
    setScheduleModalVisible(true);
  };

  const getMedicineSchedules = (medicineId: string) => {
    return schedules.filter((schedule) => schedule.medicineId === medicineId);
  };

  return (
    <div style={{ padding: "8px" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginBottom: "16px",
        }}
      >
        <Title level={3} style={{ margin: 0, fontSize: "18px" }}>Мои лекарства</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openMedicineModal()}
          size="large"
          style={{ width: "100%" }}
        >
          Добавить лекарство
        </Button>
      </div>

      <List
        dataSource={medicines}
        renderItem={(medicine: Medicine) => {
          const medicineSchedules = getMedicineSchedules(medicine.id);

          return (
            <Card
              key={medicine.id}
              style={{ marginBottom: "12px" }}
              actions={[
                <Button
                  key="schedule"
                  icon={<ClockCircleOutlined />}
                  onClick={() => openScheduleModal(medicine)}
                  style={{ fontSize: "12px" }}
                >
                  Расписание
                </Button>,
                <Button
                  key="edit"
                  icon={<EditOutlined />}
                  onClick={() => openMedicineModal(medicine)}
                  style={{ fontSize: "12px" }}
                >
                  Изменить
                </Button>,
                <Button
                  key="delete"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDeleteMedicine(medicine.id)}
                  style={{ fontSize: "12px" }}
                >
                  Удалить
                </Button>,
              ]}
            >
              <div style={{ marginBottom: "12px" }}>
                <Title level={4} style={{ margin: 0, fontSize: "16px" }}>
                  {medicine.name}
                </Title>
                <Text type="secondary" style={{ fontSize: "14px" }}>
                  {medicine.dosage} {medicine.unit}
                </Text>
                {medicine.description && (
                  <div style={{ marginTop: "4px" }}>
                    <Text type="secondary" style={{ fontSize: "12px" }}>{medicine.description}</Text>
                  </div>
                )}
              </div>

              {medicineSchedules.length > 0 && (
                <div>
                  <Text strong style={{ fontSize: "14px" }}>Расписание приема:</Text>
                  <div style={{ marginTop: "8px" }}>
                    {medicineSchedules.map((schedule: MedicineSchedule) => (
                      <div key={schedule.id} style={{ marginBottom: "8px", padding: "8px", backgroundColor: "#f5f5f5", borderRadius: "6px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                            <Tag color={getPeriodColor(schedule.period)} style={{ fontSize: "11px" }}>
                              {getPeriodLabel(schedule.period)}
                            </Tag>
                            <Text style={{ fontSize: "12px" }}>{schedule.time}</Text>
                            {!schedule.isActive && <Tag color="red" style={{ fontSize: "11px" }}>Неактивно</Tag>}
                          </div>
                          <Text type="secondary" style={{ fontSize: "11px" }}>
                            {getDaysOfWeekLabel(schedule.daysOfWeek)}
                          </Text>
                          <div style={{ display: "flex", gap: "4px", marginTop: "4px" }}>
                            <Button
                              size="small"
                              icon={<EditOutlined />}
                              onClick={() =>
                                openScheduleModal(medicine, schedule)
                              }
                              style={{ fontSize: "10px", height: "24px" }}
                            />
                            <Button
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                              onClick={() => handleDeleteSchedule(schedule.id)}
                              style={{ fontSize: "10px", height: "24px" }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        }}
      />

      {/* Medicine Modal */}
      <Modal
        title={editingMedicine ? "Изменить лекарство" : "Добавить лекарство"}
        open={medicineModalVisible}
        onCancel={() => {
          setMedicineModalVisible(false);
          setEditingMedicine(null);
          medicineForm.resetFields();
        }}
        footer={null}
      >
        <Form
          form={medicineForm}
          layout="vertical"
          onFinish={
            editingMedicine ? handleUpdateMedicine : handleCreateMedicine
          }
        >
          <Form.Item
            name="name"
            label="Название"
            rules={[{ required: true, message: "Введите название лекарства" }]}
          >
            <Input placeholder="Например: Метформин" />
          </Form.Item>

          <Form.Item
            name="dosage"
            label="Дозировка"
            rules={[{ required: true, message: "Введите дозировку" }]}
          >
            <Input placeholder="Например: 500" />
          </Form.Item>

          <Form.Item
            name="unit"
            label="Единица измерения"
            rules={[{ required: true, message: "Введите единицу измерения" }]}
          >
            <Select placeholder="Выберите единицу">
              <Option value="мг">мг</Option>
              <Option value="г">г</Option>
              <Option value="мл">мл</Option>
              <Option value="таблетка">таблетка</Option>
              <Option value="капсула">капсула</Option>
              <Option value="ед">ед</Option>
            </Select>
          </Form.Item>

          <Form.Item name="description" label="Описание">
            <Input.TextArea placeholder="Дополнительная информация" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingMedicine ? "Сохранить" : "Добавить"}
              </Button>
              <Button onClick={() => setMedicineModalVisible(false)}>
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Schedule Modal */}
      <Modal
        title={editingSchedule ? "Изменить расписание" : "Добавить расписание"}
        open={scheduleModalVisible}
        onCancel={() => {
          setScheduleModalVisible(false);
          setEditingSchedule(null);
          scheduleForm.resetFields();
        }}
        footer={null}
      >
        <Form
          form={scheduleForm}
          layout="vertical"
          onFinish={
            editingSchedule ? handleUpdateSchedule : handleCreateSchedule
          }
        >
          <Form.Item
            name="time"
            label="Время приема"
            rules={[{ required: true, message: "Выберите время" }]}
          >
            <Input type="time" />
          </Form.Item>

          <Form.Item
            name="period"
            label="Период дня"
            rules={[{ required: true, message: "Выберите период" }]}
          >
            <Select>
              <Option value="morning">Утро</Option>
              <Option value="afternoon">День</Option>
              <Option value="evening">Вечер</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="daysOfWeek"
            label="Дни недели"
            rules={[{ required: true, message: "Выберите дни недели" }]}
          >
            <Select mode="multiple" placeholder="Выберите дни">
              <Option value={0}>Воскресенье</Option>
              <Option value={1}>Понедельник</Option>
              <Option value={2}>Вторник</Option>
              <Option value={3}>Среда</Option>
              <Option value={4}>Четверг</Option>
              <Option value={5}>Пятница</Option>
              <Option value={6}>Суббота</Option>
            </Select>
          </Form.Item>

          <Form.Item name="isActive" label="Активно" valuePropName="checked">
            <Select>
              <Option value={true}>Да</Option>
              <Option value={false}>Нет</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingSchedule ? "Сохранить" : "Добавить"}
              </Button>
              <Button onClick={() => setScheduleModalVisible(false)}>
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
