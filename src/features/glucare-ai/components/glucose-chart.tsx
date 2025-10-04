import React from 'react';
import { Card, Typography, Row, Col, Statistic, Tag, Progress } from 'antd';
import { 
  LineChartOutlined, 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  MinusOutlined,
  ClockCircleOutlined,
  BulbOutlined
} from '@ant-design/icons';
import { useGlucareAIMockData } from '../hooks/use-glucare-ai-mock-data';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

export const GlucoseChart: React.FC = () => {
  const { getGlucoseData, lastAnalysis, getTimeInRange, getGlucoseTrend } = useGlucareAIMockData();
  
  const glucoseData = getGlucoseData();
  const timeInRange = getTimeInRange();
  const trend = getGlucoseTrend();

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <ArrowUpOutlined style={{ color: '#ff4d4f' }} />;
      case 'falling':
        return <ArrowDownOutlined style={{ color: '#52c41a' }} />;
      default:
        return <MinusOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'rising':
        return 'Растёт';
      case 'falling':
        return 'Снижается';
      default:
        return 'Стабильно';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'rising':
        return '#ff4d4f';
      case 'falling':
        return '#52c41a';
      default:
        return '#1890ff';
    }
  };

  const getGlucoseRange = (value: number) => {
    if (value < 3.5) return { level: 'critical', color: '#722ed1', label: 'Критически низкий' };
    if (value < 4.0) return { level: 'high', color: '#ff4d4f', label: 'Низкий' };
    if (value <= 7.0) return { level: 'low', color: '#52c41a', label: 'Нормальный' };
    if (value <= 10.0) return { level: 'medium', color: '#faad14', label: 'Повышенный' };
    return { level: 'critical', color: '#722ed1', label: 'Критически высокий' };
  };

  const currentValue = glucoseData.find(d => d.type === 'actual')?.value || 0;
  const predictedValue = glucoseData.find(d => d.type === 'predicted')?.value || 0;
  const currentRange = getGlucoseRange(currentValue);
  const predictedRange = getGlucoseRange(predictedValue);

  // Simple chart visualization using CSS
  const renderSimpleChart = () => {
    const maxValue = Math.max(...glucoseData.map(d => d.value));
    const minValue = Math.min(...glucoseData.map(d => d.value));
    const range = maxValue - minValue;
    const padding = range * 0.1;

    return (
      <div style={{ 
        height: '200px', 
        position: 'relative', 
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px 0'
      }}>
        {/* Chart lines */}
        <div style={{ 
          position: 'absolute', 
          top: '16px', 
          left: '16px', 
          right: '16px', 
          bottom: '16px',
          display: 'flex',
          alignItems: 'end',
          justifyContent: 'space-between'
        }}>
          {glucoseData.slice(-8).map((point, index) => {
            const height = ((point.value - minValue + padding) / (range + padding * 2)) * 100;
            const isPredicted = point.type === 'predicted';
            
            return (
              <div
                key={index}
                style={{
                  width: '12px',
                  height: `${height}%`,
                  backgroundColor: isPredicted ? '#faad14' : '#1890ff',
                  borderRadius: '2px',
                  position: 'relative',
                  opacity: isPredicted ? 0.7 : 1,
                  border: isPredicted ? '2px dashed #faad14' : 'none',
                }}
                title={`${point.value} ${point.unit} - ${dayjs(point.timestamp).format('HH:mm')}`}
              />
            );
          })}
        </div>
        
        {/* Chart labels */}
        <div style={{ 
          position: 'absolute', 
          bottom: '4px', 
          left: '16px', 
          right: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '10px',
          color: '#666'
        }}>
          <span>История</span>
          <span>Прогноз</span>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          <LineChartOutlined style={{ marginRight: '8px' }} />
          График сахара с прогнозом
        </Title>

        {/* Current Status */}
        <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
          <Col xs={12} sm={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <Statistic
                title="Текущий уровень"
                value={currentValue}
                precision={1}
                suffix="ммоль/л"
                valueStyle={{ 
                  color: currentRange.color, 
                  fontSize: '20px',
                  fontWeight: 'bold'
                }}
              />
              <Tag color={currentRange.color} style={{ marginTop: '8px' }}>
                {currentRange.label}
              </Tag>
            </Card>
          </Col>
          <Col xs={12} sm={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>
                  {getTrendIcon(trend)}
                </span>
                <div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Тренд</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: getTrendColor(trend) }}>
                    {getTrendText(trend)}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <Statistic
                title="Прогноз (1ч)"
                value={predictedValue}
                precision={1}
                suffix="ммоль/л"
                valueStyle={{ 
                  color: predictedRange.color, 
                  fontSize: '18px'
                }}
              />
              <Tag color={predictedRange.color} style={{ marginTop: '8px', fontSize: '10px' }}>
                {predictedRange.label}
              </Tag>
            </Card>
          </Col>
        </Row>

        {/* Chart */}
        {renderSimpleChart()}

        {/* Time in Range */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <Text strong style={{ fontSize: '14px' }}>
              <ClockCircleOutlined style={{ marginRight: '8px' }} />
              Время в целевом диапазоне
            </Text>
            <Text style={{ fontSize: '14px', fontWeight: 'bold', color: timeInRange >= 70 ? '#52c41a' : '#faad14' }}>
              {timeInRange}%
            </Text>
          </div>
          <Progress
            percent={timeInRange}
            strokeColor={timeInRange >= 70 ? '#52c41a' : timeInRange >= 50 ? '#faad14' : '#ff4d4f'}
            showInfo={false}
            size="small"
          />
          <Text type="secondary" style={{ fontSize: '11px' }}>
            Цель: 70% времени в диапазоне 3.9-10.0 ммоль/л
          </Text>
        </div>

        {/* AI Insights */}
        {lastAnalysis && (
          <div
            style={{
              padding: '12px',
              backgroundColor: '#f0f9ff',
              border: '1px solid #91d5ff',
              borderRadius: '8px',
              marginTop: '16px',
            }}
          >
            <Text style={{ fontSize: '12px', color: '#1890ff' }}>
              <BulbOutlined style={{ marginRight: '8px' }} />
              <strong>AI Анализ:</strong> {lastAnalysis.analysis.insights[0]}
            </Text>
          </div>
        )}

        {/* Legend */}
        <div style={{ marginTop: '16px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '12px', height: '12px', backgroundColor: '#1890ff', borderRadius: '2px' }}></div>
            <Text style={{ fontSize: '11px' }}>Фактические данные</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '12px', height: '12px', backgroundColor: '#faad14', borderRadius: '2px', border: '2px dashed #faad14' }}></div>
            <Text style={{ fontSize: '11px' }}>AI Прогноз</Text>
          </div>
        </div>
      </Card>
    </div>
  );
};
