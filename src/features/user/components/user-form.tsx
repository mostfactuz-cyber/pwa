import { Form, Input, Select, Button, Space, message } from "antd";
import type {
  CreateUserRequest,
  UpdateUserRequest,
  UserResponse,
} from "../types";
import {
  useCreateUser,
  useUpdateUser,
  useDepartments,
  useRoles,
} from "../queries/user-queries";

interface UserFormProps {
  user?: UserResponse;
  onSuccess: () => void;
  onCancel: () => void;
}

export const UserForm = ({ user, onSuccess, onCancel }: UserFormProps) => {
  const [form] = Form.useForm();
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();
  const { data: departments = [] } = useDepartments();
  const { data: roles = [] } = useRoles();

  const isEdit = !!user;

  const handleSubmit = async (
    values: CreateUserRequest | UpdateUserRequest
  ) => {
    try {
      if (isEdit) {
        await updateUserMutation.mutateAsync({ id: user.id, data: values });
        message.success("Пользователь успешно обновлен");
      } else {
        await createUserMutation.mutateAsync(values as CreateUserRequest);
        message.success("Пользователь успешно создан");
      }
      onSuccess();
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : "Операция не удалась"
      );
    }
  };

  const departmentOptions = departments.map((dept) => ({
    value: dept.id,
    label: dept.name,
  }));

  const roleOptions = roles.map((role) => ({
    value: role.id,
    label: role.name,
  }));

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={user}
      onFinish={handleSubmit}
    >
      <Form.Item
        name="fullName"
        label="Ф.И.О."
        rules={[
          { required: true, message: "Пожалуйста, введите Ф.И.О." },
          { min: 3, message: "Ф.И.О. должно содержать минимум 3 символа" },
          { max: 255, message: "Ф.И.О. не должно превышать 255 символов" },
        ]}
      >
        <Input placeholder="Введите Ф.И.О." />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Пожалуйста, введите email" },
          { type: "email", message: "Введите корректный email" },
        ]}
      >
        <Input placeholder="Введите email" />
      </Form.Item>

      <Form.Item
        name="phone"
        label="Телефон"
        rules={[
          { required: true, message: "Пожалуйста, введите номер телефона" },
          {
            pattern: /^\d+$/,
            message: "Телефон должен содержать только цифры",
          },
        ]}
      >
        <Input placeholder="Введите номер телефона" />
      </Form.Item>

      <Form.Item
        name="telegramUsername"
        label="Telegram никнейм"
        rules={[
          { required: true, message: "Пожалуйста, введите Telegram никнейм" },
          { min: 5, message: "Никнейм должен содержать минимум 5 символов" },
          { max: 16, message: "Никнейм не должен превышать 16 символов" },
        ]}
      >
        <Input placeholder="Введите Telegram никнейм" />
      </Form.Item>

      <Form.Item
        name="password"
        label="Пароль"
        rules={[
          { required: !isEdit, message: "Пожалуйста, введите пароль" },
          { min: 8, message: "Пароль должен содержать минимум 8 символов" },
        ]}
      >
        <Input.Password
          placeholder={
            isEdit ? "Оставьте пустым, чтобы не изменять" : "Введите пароль"
          }
        />
      </Form.Item>

      <Form.Item
        name="departmentId"
        label="Отдел"
        rules={[{ required: true, message: "Пожалуйста, выберите отдел" }]}
      >
        <Select placeholder="Выберите отдел" options={departmentOptions} />
      </Form.Item>

      <Form.Item
        name="rolesIds"
        label="Роли"
        rules={[{ required: true, message: "Пожалуйста, выберите роли" }]}
      >
        <Select
          mode="multiple"
          placeholder="Выберите роли"
          options={roleOptions}
        />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button
            type="primary"
            htmlType="submit"
            loading={
              createUserMutation.isPending || updateUserMutation.isPending
            }
          >
            {isEdit ? "Обновить" : "Создать"}
          </Button>
          <Button onClick={onCancel}>Отмена</Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
