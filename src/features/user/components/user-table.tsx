import { Table, Button, Space, Tag } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { UserResponse } from "../types";

interface UserTableProps {
  data: UserResponse[];
  loading?: boolean;
  onEdit: (user: UserResponse) => void;
  onDelete: (user: UserResponse) => void;
}

export const UserTable = ({
  data,
  loading,
  onEdit,
  onDelete,
}: UserTableProps) => {
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    // {
    //   title: "Аватар",
    //   dataIndex: "fullName",
    //   key: "avatar",
    //   width: 80,
    //   render: (fullName: string) => (
    //     <Avatar icon={<UserOutlined />} size="small">
    //       {fullName.charAt(0).toUpperCase()}
    //     </Avatar>
    //   ),
    // },
    {
      title: "Ф.И.О.",
      dataIndex: "fullName",
      key: "fullName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Телефон",
      dataIndex: "phone",
      key: "phone",
      render: (phone: number) => `+${phone}`,
    },
    {
      title: "Telegram",
      dataIndex: "telegramUsername",
      key: "telegramUsername",
      render: (username: string) => username ? `@${username}` : "-",
    },
    {
      title: "Отдел",
      dataIndex: "department",
      key: "department",
      render: (department: { name: string }) => (
        <Tag color="blue">{department.name}</Tag>
      ),
    },
    {
      title: "Роли",
      dataIndex: "roles",
      key: "roles",
      render: (roles: { name: string; code: string }[]) => (
        <Space wrap>
          {roles.map((role) => (
            <Tag key={role.code} color="green">
              {role.name}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: "Дата создания",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => new Date(date).toLocaleDateString("ru-RU"),
    },
    {
      title: "Действия",
      key: "actions",
      width: 120,
      render: (_: unknown, record: UserResponse) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Редактировать
          </Button>
          <Button
            type="primary"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
          >
            Удалить
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      loading={loading}
      rowKey="id"
      pagination={{
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) =>
          `${range[0]}-${range[1]} из ${total} элементов`,
      }}
    />
  );
};
