import { useState } from 'react';
import { Tabs } from 'antd';
import { CalendarOutlined, MedicineBoxOutlined, BarChartOutlined } from '@ant-design/icons';
import { CalendarView } from './calendar-view';
import { MedicinesList } from './medicines-list';
import { StatisticsView } from './statistics-view';

export const IndexMedicine = () => {
  const [activeTab, setActiveTab] = useState('calendar');

  const tabItems = [
    {
      key: 'calendar',
      label: (
        <span>
          <CalendarOutlined />
          Сегодня
        </span>
      ),
      children: <CalendarView />,
    },
    {
      key: 'medicines',
      label: (
        <span>
          <MedicineBoxOutlined />
          Мои лекарства
        </span>
      ),
      children: <MedicinesList />,
    },
    {
      key: 'statistics',
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <StatisticsView />,
    },
  ];

  return (
    <div style={{ minHeight: 'calc(100vh - 200px)' }}>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        size="large"
        centered
        tabBarStyle={{
          marginBottom: 0,
          backgroundColor: '#fff',
          padding: '0 8px',
        }}
        style={{
          backgroundColor: '#fff',
        }}
      />
    </div>
  );
};
