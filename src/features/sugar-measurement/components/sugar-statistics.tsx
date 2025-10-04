import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Typography, Tag, List, DatePicker } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined, 
  MinusOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined
} from '@ant-design/icons';
import { useSugarMockData } from '../hooks/use-sugar-mock-data';
import { SUGAR_RANGES } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const SugarStatistics: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const { getStatistics, getRecentMeasurements, getSugarRange } = useSugarMockData();
  const statistics = getStatistics();
  const recentMeasurements = getRecentMeasurements(5);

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
        return 'Растет';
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

  const getRangeStats = () => {
    const total = statistics.totalMeasurements;
    if (total === 0) return [];

    return [
      {
        range: SUGAR_RANGES.normal,
        count: statistics.normalRangeCount,
        percentage: (statistics.normalRangeCount / total) * 100,
        icon: <CheckCircleOutlined />,
      },
      {
        range: SUGAR_RANGES.elevated,
        count: statistics.highRangeCount,
        percentage: (statistics.highRangeCount / total) * 100,
        icon: <ExclamationCircleOutlined />,
      },
      {
        range: SUGAR_RANGES.low,
        count: statistics.lowRangeCount,
        percentage: (statistics.lowRangeCount / total) * 100,
        icon: <WarningOutlined />,
      },
      {
        range: SUGAR_RANGES.critical,
        count: statistics.criticalRangeCount,
        percentage: (statistics.criticalRangeCount / total) * 100,
        icon: <CloseCircleOutlined />,
      },
    ].filter(item => item.count > 0);
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          📈 Статистика сахара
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
                title="Средний уровень"
                value={statistics.averageValue}
                precision={1}
                suffix="ммоль/л"
                valueStyle={{ fontSize: '18px', color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Минимум"
                value={statistics.minValue}
                precision={1}
                suffix="ммоль/л"
                valueStyle={{ fontSize: '18px', color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Максимум"
                value={statistics.maxValue}
                precision={1}
                suffix="ммоль/л"
                valueStyle={{ fontSize: '18px', color: '#ff4d4f' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Всего измерений"
                value={statistics.totalMeasurements}
                valueStyle={{ fontSize: '18px', color: '#722ed1' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Trend */}
        <Card style={{ marginBottom: '16px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>
              {getTrendIcon(statistics.lastWeekTrend)}
            </span>
            <Text strong style={{ fontSize: '16px', color: getTrendColor(statistics.lastWeekTrend) }}>
              Тренд за неделю: {getTrendText(statistics.lastWeekTrend)}
            </Text>
          </div>
        </Card>

        {/* Range Statistics */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Распределение по зонам
        </Title>
        <List
          dataSource={getRangeStats()}
          renderItem={(item) => (
            <Card style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: item.range.color, fontSize: '16px' }}>
                    {item.icon}
                  </span>
                  <div>
                    <Text strong style={{ fontSize: '14px' }}>{item.range.label}</Text>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {item.range.description}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: item.range.color }}>
                    {item.count}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {item.percentage.toFixed(1)}%
                  </div>
                </div>
              </div>
              <Progress
                percent={item.percentage}
                strokeColor={item.range.color}
                showInfo={false}
                size="small"
                style={{ marginTop: '8px' }}
              />
            </Card>
          )}
        />

        {/* Recent Measurements */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Последние измерения
        </Title>
        <List
          dataSource={recentMeasurements}
          renderItem={(measurement) => {
            const range = getSugarRange(measurement.value);
            return (
              <Card size="small" style={{ marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <Text strong style={{ fontSize: '14px', color: range.color }}>
                      {measurement.value} {measurement.unit}
                    </Text>
                    <div style={{ fontSize: '11px', color: '#666' }}>
                      {dayjs(measurement.measuredAt).format('DD.MM.YYYY HH:mm')}
                    </div>
                  </div>
                  <Tag color={range.color} style={{ fontSize: '10px' }}>
                    {range.label}
                  </Tag>
                </div>
              </Card>
            );
          }}
        />
      </Card>
    </div>
  );
};
