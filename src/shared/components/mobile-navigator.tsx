import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from 'antd';
import {
  HomeOutlined,
  MedicineBoxOutlined,
  BarChartOutlined,
  UserOutlined,
  HeartOutlined,
  CoffeeOutlined,
  SmileOutlined,
  MehOutlined,
} from '@ant-design/icons';

const MobileNavigator: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const getButtonStyle = (path: string) => {
    return {
      height: '60px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      borderRadius: '0',
      backgroundColor: isActive(path) ? '#e6f7ff' : 'transparent',
      color: isActive(path) ? '#1677ff' : '#666',
      fontSize: '12px',
      fontWeight: isActive(path) ? 600 : 400,
      flex: 1,
    };
  };

  const getIconStyle = (path: string) => {
    return {
      fontSize: '20px',
      marginBottom: '4px',
      color: isActive(path) ? '#1677ff' : '#666',
    };
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: '#fff',
        borderTop: '1px solid #f0f0f0',
        display: 'flex',
        boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Button
        style={getButtonStyle('/')}
        onClick={() => navigate('/')}
        icon={<HomeOutlined style={getIconStyle('/')} />}
      >
        Главная
      </Button>
      
      <Button
        style={getButtonStyle('/medicine')}
        onClick={() => navigate('/medicine')}
        icon={<MedicineBoxOutlined style={getIconStyle('/medicine')} />}
      >
        Лекарства
      </Button>
      
      <Button
        style={getButtonStyle('/sugar-measurement')}
        onClick={() => navigate('/sugar-measurement')}
        icon={<HeartOutlined style={getIconStyle('/sugar-measurement')} />}
      >
        Сахар
      </Button>
      
      <Button
        style={getButtonStyle('/eating')}
        onClick={() => navigate('/eating')}
        icon={<CoffeeOutlined style={getIconStyle('/eating')} />}
      >
        Еда
      </Button>
      
      <Button
        style={getButtonStyle('/activity')}
        onClick={() => navigate('/activity')}
        icon={<SmileOutlined style={getIconStyle('/activity')} />}
      >
        Активность
      </Button>
      
      <Button
        style={getButtonStyle('/mood')}
        onClick={() => navigate('/mood')}
        icon={<MehOutlined style={getIconStyle('/mood')} />}
      >
        Настроение
      </Button>
      
      <Button
        style={getButtonStyle('/statistics')}
        onClick={() => navigate('/statistics')}
        icon={<BarChartOutlined style={getIconStyle('/statistics')} />}
      >
        Статистика
      </Button>
      
      <Button
        style={getButtonStyle('/profile')}
        onClick={() => navigate('/profile')}
        icon={<UserOutlined style={getIconStyle('/profile')} />}
      >
        Профиль
      </Button>
    </div>
  );
};

export default MobileNavigator;
