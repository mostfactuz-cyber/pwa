import { Modal } from 'antd';
import type { UserResponse } from '../types';
import { UserForm } from './user-form';

interface UserUpdateProps {
  user: UserResponse | null;
  visible: boolean;
  onCancel: () => void;
  onSuccess: () => void;
}

export const UserUpdate = ({ user, visible, onCancel, onSuccess }: UserUpdateProps) => {
  return (
    <Modal
      title="Обновить пользователя"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
    >
      {user && (
        <UserForm
          user={user}
          onSuccess={onSuccess}
          onCancel={onCancel}
        />
      )}
    </Modal>
  );
};
