import { Descriptions, Tag, Button, Space, Avatar } from "antd";
import { EditOutlined, UserOutlined } from "@ant-design/icons";
import type { UserResponse } from "../types";

interface UserShowProps {
  user: UserResponse;
  onEdit: (user: UserResponse) => void;
}

export const UserShow = ({ user, onEdit }: UserShowProps) => {
  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={() => onEdit(user)}
        >
          Редактировать пользователя
        </Button>
      </Space>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">
          {user.id}
        </Descriptions.Item>
        <Descriptions.Item label="Аватар">
          <Avatar icon={<UserOutlined />} size="large">
            {user.fullName.charAt(0).toUpperCase()}
          </Avatar>
        </Descriptions.Item>
        <Descriptions.Item label="Ф.И.О.">
          {user.fullName}
        </Descriptions.Item>
        <Descriptions.Item label="Email">
          {user.email}
        </Descriptions.Item>
        <Descriptions.Item label="Телефон">
          +{user.phone}
        </Descriptions.Item>
        <Descriptions.Item label="Telegram">
          {user.telegramUsername ? `@${user.telegramUsername}` : "Не указан"}
        </Descriptions.Item>
        <Descriptions.Item label="Отдел">
          <Tag color="blue">{user.department.name}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Роли">
          <Space wrap>
            {user.roles.map((role) => (
              <Tag key={role.id} color="green">
                {role.name}
              </Tag>
            ))}
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label="Дата создания">
          {new Date(user.createdAt).toLocaleString("ru-RU")}
        </Descriptions.Item>
      </Descriptions>
    </div>
  );
};


