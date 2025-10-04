import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Typography, List, DatePicker } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined, 
  MinusOutlined,
  SmileOutlined,
  MehOutlined,
  FrownOutlined,
  HeartOutlined
} from '@ant-design/icons';
import { useMoodMockData } from '../hooks/use-mood-mock-data';
import { MOOD_OPTIONS } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const MoodStatistics: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const { getStatistics, getRecentMoods } = useMoodMockData();
  const statistics = getStatistics();
  const recentMoods = getRecentMoods(5);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
      case 'declining':
        return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <MinusOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'Улучшается';
      case 'declining':
        return 'Ухудшается';
      default:
        return 'Стабильно';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving':
        return '#52c41a';
      case 'declining':
        return '#ff4d4f';
      default:
        return '#1890ff';
    }
  };

  const getMoodIcon = (moodType: string) => {
    switch (moodType) {
      case 'good':
        return <SmileOutlined style={{ color: '#52c41a', fontSize: '16px' }} />;
      case 'normal':
        return <MehOutlined style={{ color: '#1890ff', fontSize: '16px' }} />;
      case 'bad':
        return <FrownOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />;
      default:
        return <MehOutlined style={{ color: '#1890ff', fontSize: '16px' }} />;
    }
  };

  const getMoodStats = () => {
    return MOOD_OPTIONS.map(option => ({
      ...option,
      count: statistics[`${option.value}Moods` as keyof typeof statistics] as number,
      percentage: statistics.moodDistribution[option.value],
    })).filter(stat => stat.count > 0);
  };

  const getAverageMoodText = (average: number) => {
    if (average >= 2.5) return 'Хорошее';
    if (average >= 1.5) return 'Нормальное';
    return 'Плохое';
  };

  const getAverageMoodColor = (average: number) => {
    if (average >= 2.5) return '#52c41a';
    if (average >= 1.5) return '#1890ff';
    return '#ff4d4f';
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          📊 Статистика настроения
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
                title="Всего записей"
                value={statistics.totalMoods}
                prefix={<HeartOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />}
                valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Хороших"
                value={statistics.goodMoods}
                prefix={<SmileOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
                valueStyle={{ color: '#52c41a', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Нормальных"
                value={statistics.normalMoods}
                prefix={<MehOutlined style={{ color: '#1890ff', fontSize: '16px' }} />}
                valueStyle={{ color: '#1890ff', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Плохих"
                value={statistics.badMoods}
                prefix={<FrownOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />}
                valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Average Mood */}
        <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
          <Col xs={24} sm={12}>
            <Card style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>
                  {getMoodIcon(statistics.averageMood >= 2.5 ? 'good' : statistics.averageMood >= 1.5 ? 'normal' : 'bad')}
                </span>
                <div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Среднее настроение</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: getAverageMoodColor(statistics.averageMood) }}>
                    {getAverageMoodText(statistics.averageMood)}
                  </div>
                  <div style={{ fontSize: '11px', color: '#666' }}>
                    {statistics.averageMood.toFixed(1)}/3.0
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12}>
            <Card style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>
                  {getTrendIcon(statistics.lastWeekTrend)}
                </span>
                <div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Тренд</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: getTrendColor(statistics.lastWeekTrend) }}>
                    {getTrendText(statistics.lastWeekTrend)}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Mood Distribution */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Распределение настроений
        </Title>
        <List
          dataSource={getMoodStats()}
          renderItem={(item) => (
            <Card style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '24px' }}>{item.emoji}</span>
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

        {/* Recent Moods */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Последние записи
        </Title>
        <List
          dataSource={recentMoods}
          renderItem={(mood) => {
            const moodOption = MOOD_OPTIONS.find(option => option.value === mood.mood);
            return (
              <Card size="small" style={{ marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '20px' }}>{moodOption?.emoji}</span>
                    <div>
                      <Text strong style={{ fontSize: '13px' }}>{moodOption?.label}</Text>
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        {dayjs(mood.recordedAt).format('DD.MM.YYYY HH:mm')}
                      </div>
                      {mood.comment && (
                        <div style={{ fontSize: '10px', color: '#666', fontStyle: 'italic' }}>
                          "{mood.comment}"
                        </div>
                      )}
                    </div>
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
            backgroundColor: '#fff7e6',
            border: '1px solid #ffd591',
            borderRadius: '8px',
          }}
        >
          <Text style={{ fontSize: '12px', color: '#fa8c16' }}>
            💡 <strong>Связь с диабетом:</strong> Настроение напрямую влияет на уровень сахара в крови. 
            Стресс и плохое настроение могут повышать глюкозу, а хорошее настроение помогает лучше контролировать диабет. 
            Регулярно отмечайте своё эмоциональное состояние!
          </Text>
        </div>
      </Card>
    </div>
  );
};
