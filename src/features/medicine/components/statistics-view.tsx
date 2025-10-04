import { useState } from 'react';
import { Card, Typography, DatePicker, Row, Col, Statistic, Progress, List, Tag } from 'antd';
import { CalendarOutlined, CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useMockData } from '../hooks/use-mock-data';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const StatisticsView: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const { getStatistics } = useMockData();
  const statistics = getStatistics();

  const getAdherenceColor = (rate: number) => {
    if (rate >= 90) return '#52c41a';
    if (rate >= 70) return '#faad14';
    return '#ff4d4f';
  };

  const getAdherenceStatus = (rate: number) => {
    if (rate >= 90) return 'Отлично';
    if (rate >= 70) return 'Хорошо';
    if (rate >= 50) return 'Удовлетворительно';
    return 'Требует внимания';
  };

  return (
    <div style={{ padding: '8px' }}>
      <div style={{ marginBottom: '16px' }}>
        <Title level={3} style={{ fontSize: '18px', marginBottom: '12px' }}>Статистика приема лекарств</Title>
        <RangePicker
          value={dateRange}
          onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
          style={{ width: '100%' }}
          size="large"
        />
      </div>

      {/* Overall Statistics */}
      <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
        <Col xs={12} sm={12} md={6}>
          <Card style={{ textAlign: 'center' }}>
            <Statistic
              title="Общий процент"
              value={statistics.overallAdherenceRate}
              precision={0}
              suffix="%"
              valueStyle={{ color: getAdherenceColor(statistics.overallAdherenceRate), fontSize: '20px' }}
            />
            <Progress
              percent={statistics.overallAdherenceRate}
              status="active"
              strokeColor={getAdherenceColor(statistics.overallAdherenceRate)}
              showInfo={false}
              size="small"
            />
            <Text type="secondary" style={{ fontSize: '11px' }}>{getAdherenceStatus(statistics.overallAdherenceRate)}</Text>
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card style={{ textAlign: 'center' }}>
            <Statistic
              title="Принято"
              value={statistics.totalTaken}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
              valueStyle={{ color: '#52c41a', fontSize: '18px' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card style={{ textAlign: 'center' }}>
            <Statistic
              title="Пропущено"
              value={statistics.totalSkipped}
              prefix={<CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />}
              valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card style={{ textAlign: 'center' }}>
            <Statistic
              title="Ожидают"
              value={statistics.totalPending}
              prefix={<ExclamationCircleOutlined style={{ color: '#faad14', fontSize: '16px' }} />}
              valueStyle={{ color: '#faad14', fontSize: '18px' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Daily Statistics */}
      <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>Ежедневная статистика</Title>
      <List
        dataSource={statistics.dailyAdherence}
        renderItem={(item) => (
          <Card style={{ marginBottom: '8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarOutlined style={{ color: '#1677ff' }} />
                <Text strong style={{ fontSize: '14px' }}>{dayjs(item.date).format('DD.MM.YYYY')}</Text>
              </div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                <Tag color="green" style={{ fontSize: '11px' }}>Принято: {item.taken}</Tag>
                <Tag color="red" style={{ fontSize: '11px' }}>Пропущено: {item.skipped}</Tag>
                <Tag color="blue" style={{ fontSize: '11px' }}>Ожидает: {item.pending}</Tag>
              </div>
              <Progress
                percent={item.adherenceRate}
                status="active"
                strokeColor={getAdherenceColor(item.adherenceRate)}
                size="small"
                showInfo={false}
              />
              <Text type="secondary" style={{ fontSize: '11px', textAlign: 'center' }}>
                {item.adherenceRate.toFixed(0)}% соблюдения
              </Text>
            </div>
          </Card>
        )}
      />
    </div>
  );
};
