import React from 'react';
import { Card, Typography, Row, Col, Statistic, Progress, List, Tag } from 'antd';
import { 
  BulbOutlined, 
  HeartOutlined, 
  MedicineBoxOutlined, 
  CoffeeOutlined, 
  SmileOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  MinusOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { useGlucareAIMockData } from '../hooks/use-glucare-ai-mock-data';
import { RISK_LEVELS } from '../types';

const { Title, Text } = Typography;

export const AIAnalysis: React.FC = () => {
  const { lastAnalysis, getRiskTrend, getTimeInRange } = useGlucareAIMockData();
  const riskTrend = getRiskTrend();
  const timeInRange = getTimeInRange();

  if (!lastAnalysis) {
    return (
      <div style={{ padding: '8px' }}>
        <Card>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <BulbOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
            <div style={{ marginTop: '16px' }}>
              <Text type="secondary">Запустите анализ для получения данных</Text>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
      case 'worsening':
        return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <MinusOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'Улучшается';
      case 'worsening':
        return 'Ухудшается';
      default:
        return 'Стабильно';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving':
        return '#52c41a';
      case 'worsening':
        return '#ff4d4f';
      default:
        return '#1890ff';
    }
  };

  const getRiskLevelInfo = (level: string) => {
    return RISK_LEVELS[level as keyof typeof RISK_LEVELS] || RISK_LEVELS.low;
  };

  const getCorrelationColor = (value: number) => {
    if (value >= 0.7) return '#52c41a';
    if (value >= 0.4) return '#faad14';
    return '#ff4d4f';
  };

  const getCorrelationText = (value: number) => {
    if (value >= 0.7) return 'Сильная';
    if (value >= 0.4) return 'Умеренная';
    return 'Слабая';
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          <BulbOutlined style={{ marginRight: '8px' }} />
          AI Анализ данных
        </Title>

        {/* Current Status */}
        <Card size="small" style={{ marginBottom: '16px', backgroundColor: '#f0f9ff' }}>
          <Title level={4} style={{ fontSize: '16px', marginBottom: '12px' }}>
            Текущее состояние
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <Statistic
                  title="Уровень сахара"
                  value={lastAnalysis.analysis.currentStatus.glucose}
                  precision={1}
                  suffix="ммоль/л"
                  valueStyle={{ 
                    color: getRiskLevelInfo(lastAnalysis.analysis.currentStatus.riskLevel).color,
                    fontSize: '18px'
                  }}
                />
                <Tag color={getRiskLevelInfo(lastAnalysis.analysis.currentStatus.riskLevel).color} style={{ marginTop: '4px' }}>
                  {getRiskLevelInfo(lastAnalysis.analysis.currentStatus.riskLevel).label}
                </Tag>
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>
                    {getTrendIcon(lastAnalysis.analysis.currentStatus.trend)}
                  </span>
                  <div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Тренд</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: getTrendColor(lastAnalysis.analysis.currentStatus.trend) }}>
                      {getTrendText(lastAnalysis.analysis.currentStatus.trend)}
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <Statistic
                  title="Время в диапазоне"
                  value={timeInRange}
                  precision={0}
                  suffix="%"
                  valueStyle={{ 
                    color: timeInRange >= 70 ? '#52c41a' : '#faad14',
                    fontSize: '18px'
                  }}
                />
                <Progress
                  percent={timeInRange}
                  strokeColor={timeInRange >= 70 ? '#52c41a' : '#faad14'}
                  showInfo={false}
                  size="small"
                  style={{ marginTop: '4px' }}
                />
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>
                    {getTrendIcon(riskTrend)}
                  </span>
                  <div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Риск</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: getTrendColor(riskTrend) }}>
                      {getTrendText(riskTrend)}
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Pattern Analysis */}
        <Card size="small" style={{ marginBottom: '16px' }}>
          <Title level={4} style={{ fontSize: '16px', marginBottom: '12px' }}>
            Анализ паттернов
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <CoffeeOutlined style={{ fontSize: '24px', color: '#fa8c16', marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Влияние еды
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: getCorrelationColor(lastAnalysis.analysis.patterns.mealImpact)
                }}>
                  {getCorrelationText(lastAnalysis.analysis.patterns.mealImpact)}
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {(lastAnalysis.analysis.patterns.mealImpact * 100).toFixed(0)}% корреляция
                </div>
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <SmileOutlined style={{ fontSize: '24px', color: '#52c41a', marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Влияние активности
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: getCorrelationColor(lastAnalysis.analysis.patterns.activityImpact)
                }}>
                  {getCorrelationText(lastAnalysis.analysis.patterns.activityImpact)}
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {(lastAnalysis.analysis.patterns.activityImpact * 100).toFixed(0)}% корреляция
                </div>
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <MedicineBoxOutlined style={{ fontSize: '24px', color: '#1890ff', marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Эффективность лекарств
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: getCorrelationColor(lastAnalysis.analysis.patterns.medicationEffectiveness)
                }}>
                  {getCorrelationText(lastAnalysis.analysis.patterns.medicationEffectiveness)}
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {(lastAnalysis.analysis.patterns.medicationEffectiveness * 100).toFixed(0)}% эффективность
                </div>
              </div>
            </Col>
            <Col xs={12} sm={6}>
              <div style={{ textAlign: 'center' }}>
                <HeartOutlined style={{ fontSize: '24px', color: '#722ed1', marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Влияние настроения
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: getCorrelationColor(lastAnalysis.analysis.patterns.moodCorrelation)
                }}>
                  {getCorrelationText(lastAnalysis.analysis.patterns.moodCorrelation)}
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {(lastAnalysis.analysis.patterns.moodCorrelation * 100).toFixed(0)}% корреляция
                </div>
              </div>
            </Col>
          </Row>
        </Card>

        {/* AI Insights */}
        <Card size="small" style={{ marginBottom: '16px' }}>
          <Title level={4} style={{ fontSize: '16px', marginBottom: '12px' }}>
            <BulbOutlined style={{ marginRight: '8px' }} />
            AI Инсайты
          </Title>
          <List
            dataSource={lastAnalysis.analysis.insights}
            renderItem={(insight) => (
              <List.Item style={{ padding: '8px 0' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircleOutlined style={{ color: '#52c41a', marginTop: '2px' }} />
                  <Text style={{ fontSize: '13px' }}>
                    {insight}
                  </Text>
                </div>
              </List.Item>
            )}
          />
        </Card>

        {/* Forecast Summary */}
        <Card size="small">
          <Title level={4} style={{ fontSize: '16px', marginBottom: '12px' }}>
            Прогноз на ближайшее время
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={8}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Через 1 час
                </div>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  color: getRiskLevelInfo(lastAnalysis.forecast.nextHour.value < 7 ? 'low' : 'medium').color
                }}>
                  {lastAnalysis.forecast.nextHour.value.toFixed(1)} ммоль/л
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {lastAnalysis.forecast.nextHour.confidence}% уверенность
                </div>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Через 4 часа
                </div>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  color: getRiskLevelInfo(lastAnalysis.forecast.next4Hours.value < 7 ? 'low' : 'medium').color
                }}>
                  {lastAnalysis.forecast.next4Hours.value.toFixed(1)} ммоль/л
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {lastAnalysis.forecast.next4Hours.confidence}% уверенность
                </div>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                  Завтра (диапазон)
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: getRiskLevelInfo(lastAnalysis.forecast.next24Hours.riskLevel).color
                }}>
                  {lastAnalysis.forecast.next24Hours.minValue.toFixed(1)} - {lastAnalysis.forecast.next24Hours.maxValue.toFixed(1)}
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  среднее: {lastAnalysis.forecast.next24Hours.averageValue.toFixed(1)}
                </div>
              </div>
            </Col>
          </Row>
        </Card>
      </Card>
    </div>
  );
};
