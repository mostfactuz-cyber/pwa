import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Typography, Tag, List, DatePicker } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined, 
  MinusOutlined,
  CheckCircleOutlined,
  FireOutlined
} from '@ant-design/icons';
import { useEatingMockData } from '../hooks/use-eating-mock-data';
import { MEAL_TYPES } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const MealStatistics: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const { getStatistics, getRecentMeals } = useEatingMockData();
  const statistics = getStatistics();
  const recentMeals = getRecentMeals(5);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <ArrowUpOutlined style={{ color: '#ff4d4f' }} />;
      case 'decreasing':
        return <ArrowDownOutlined style={{ color: '#52c41a' }} />;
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
        return '#ff4d4f';
      case 'decreasing':
        return '#52c41a';
      default:
        return '#1890ff';
    }
  };

  const getMealTypeStats = () => {
    return MEAL_TYPES.map(type => ({
      ...type,
      count: statistics.mealsByType[type.value],
      percentage: statistics.totalMeals > 0 
        ? (statistics.mealsByType[type.value] / statistics.totalMeals) * 100 
        : 0,
    })).filter(stat => stat.count > 0);
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          📊 Статистика питания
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
                title="Всего приёмов"
                value={statistics.totalMeals}
                prefix={<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
                valueStyle={{ color: '#52c41a', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Средние калории"
                value={statistics.averageCalories}
                precision={0}
                suffix="ккал"
                prefix={<FireOutlined style={{ color: '#fa8c16', fontSize: '16px' }} />}
                valueStyle={{ color: '#fa8c16', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Общие калории"
                value={statistics.totalCalories}
                precision={0}
                suffix="ккал"
                prefix={<FireOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />}
                valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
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

        {/* Meal Types Distribution */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Распределение по типам приёмов пищи
        </Title>
        <List
          dataSource={getMealTypeStats()}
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

        {/* Recent Meals */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Последние приёмы пищи
        </Title>
        <List
          dataSource={recentMeals}
          renderItem={(meal) => {
            const mealType = MEAL_TYPES.find(type => type.value === meal.type);
            return (
              <Card size="small" style={{ marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px' }}>{mealType?.icon}</span>
                    <div>
                      <Text strong style={{ fontSize: '13px' }}>{meal.description}</Text>
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        {dayjs(meal.eatenAt).format('DD.MM.YYYY HH:mm')}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Tag color={mealType?.color} style={{ fontSize: '10px' }}>
                      {mealType?.label}
                    </Tag>
                    {meal.calories && (
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        {meal.calories} ккал
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          }}
        />
      </Card>
    </div>
  );
};
