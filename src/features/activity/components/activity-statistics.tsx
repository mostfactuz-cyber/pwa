import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Typography, Tag, List, DatePicker } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined, 
  MinusOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FireOutlined
} from '@ant-design/icons';
import { useActivityMockData } from '../hooks/use-activity-mock-data';
import { ACTIVITY_TYPES } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const ActivityStatistics: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const { getStatistics, getRecentActivities } = useActivityMockData();
  const statistics = getStatistics();
  const recentActivities = getRecentActivities(5);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
      case 'decreasing':
        return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <MinusOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return 'Растёт';
      case 'decreasing':
        return 'Снижается';
      default:
        return 'Стабильно';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return '#52c41a';
      case 'decreasing':
        return '#ff4d4f';
      default:
        return '#1890ff';
    }
  };

  const getActivityTypeStats = () => {
    return ACTIVITY_TYPES.map(type => ({
      ...type,
      count: statistics.activitiesByType[type.value],
      percentage: statistics.totalActivities > 0 
        ? (statistics.activitiesByType[type.value] / statistics.totalActivities) * 100 
        : 0,
    })).filter(stat => stat.count > 0);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} мин`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}ч ${remainingMinutes}мин` : `${hours}ч`;
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          📊 Статистика активности
        </Title>

        <div style={{ marginBottom: '16px' }}>
          <RangePicker
            value={dateRange}
            onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
            style={{ width: '100%' }}
            size="large"
          />
        </div>

        {/* Overall Statistics */}
        <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Всего активностей"
                value={statistics.totalActivities}
                prefix={<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
                valueStyle={{ color: '#52c41a', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Общее время"
                value={formatDuration(statistics.totalDuration)}
                prefix={<ClockCircleOutlined style={{ color: '#1890ff', fontSize: '16px' }} />}
                valueStyle={{ color: '#1890ff', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Среднее время"
                value={formatDuration(Math.round(statistics.averageDuration))}
                prefix={<FireOutlined style={{ color: '#fa8c16', fontSize: '16px' }} />}
                valueStyle={{ color: '#fa8c16', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>
                  {getTrendIcon(statistics.lastWeekTrend)}
                </span>
                <div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Тренд</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: getTrendColor(statistics.lastWeekTrend) }}>
                    {getTrendText(statistics.lastWeekTrend)}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Activity Types Distribution */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Распределение по типам активности
        </Title>
        <List
          dataSource={getActivityTypeStats()}
          renderItem={(item) => (
            <Card style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <div>
                    <Text strong style={{ fontSize: '14px' }}>{item.label}</Text>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {item.description}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: item.color }}>
                    {item.count}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {item.percentage.toFixed(1)}%
                  </div>
                </div>
              </div>
              <Progress
                percent={item.percentage}
                strokeColor={item.color}
                showInfo={false}
                size="small"
                style={{ marginTop: '8px' }}
              />
            </Card>
          )}
        />

        {/* Recent Activities */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Последние активности
        </Title>
        <List
          dataSource={recentActivities}
          renderItem={(activity) => {
            const activityType = ACTIVITY_TYPES.find(type => type.value === activity.type);
            return (
              <Card size="small" style={{ marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px' }}>{activityType?.icon}</span>
                    <div>
                      <Text strong style={{ fontSize: '13px' }}>{activityType?.label}</Text>
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        {dayjs(activity.completedAt).format('DD.MM.YYYY HH:mm')}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Tag color={activityType?.color} style={{ fontSize: '10px' }}>
                      {activity.duration} мин
                    </Tag>
                  </div>
                </div>
              </Card>
            );
          }}
        />

        {/* Health Tips */}
        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            backgroundColor: '#f6ffed',
            border: '1px solid #b7eb8f',
            borderRadius: '8px',
          }}
        >
          <Text style={{ fontSize: '12px', color: '#52c41a' }}>
            💡 <strong>Польза для здоровья:</strong> Регулярная физическая активность помогает снижать уровень сахара в крови, 
            улучшает чувствительность к инсулину и общее самочувствие. Даже 15-30 минут в день приносят пользу!
          </Text>
        </div>
      </Card>
    </div>
  );
};
