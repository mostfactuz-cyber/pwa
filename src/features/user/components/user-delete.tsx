import { Modal, Button, Space, message } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import type { UserResponse } from '../types';
import { useDeleteUser } from '../queries/user-queries';

interface UserDeleteProps {
  user: UserResponse | null;
  visible: boolean;
  onCancel: () => void;
  onSuccess: () => void;
}

export const UserDelete = ({ user, visible, onCancel, onSuccess }: UserDeleteProps) => {
  const deleteUserMutation = useDeleteUser();

  const handleDelete = async () => {
    if (!user) return;

    try {
      await deleteUserMutation.mutateAsync(user.id);
      message.success('Пользователь успешно удален');
      onSuccess();
    } catch (error) {
      message.error(error instanceof Error ? error.message : 'Не удалось удалить пользователя');
    }
  };

  return (
    <Modal
      title={
        <Space>
          <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
          Удалить пользователя
        </Space>
      }
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Отмена
        </Button>,
        <Button
          key="delete"
          type="primary"
          danger
          loading={deleteUserMutation.isPending}
          onClick={handleDelete}
        >
          Удалить
        </Button>,
      ]}
    >
      <p>
        Вы уверены, что хотите удалить пользователя <strong>"{user?.fullName}"</strong>?
      </p>
      <p style={{ color: '#ff4d4f' }}>
        Это действие нельзя отменить.
      </p>
    </Modal>
  );
};


