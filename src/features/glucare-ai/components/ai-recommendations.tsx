import React, { useState } from 'react';
import { Card, Typography, List, Tag, Button, Space, Row, Col, Divider } from 'antd';
import { 
  RobotOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  ThunderboltOutlined,
  FilterOutlined,
  SortAscendingOutlined
} from '@ant-design/icons';
import { useGlucareAIMockData } from '../hooks/use-glucare-ai-mock-data';
import { RECOMMENDATION_TYPES, PRIORITY_LEVELS } from '../types';

const { Title, Text } = Typography;

export const AIRecommendations: React.FC = () => {
  const { lastAnalysis, getRecommendationsByPriority, getRecommendationsByType, getNextRecommendedAction } = useGlucareAIMockData();
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'type'>('priority');

  if (!lastAnalysis) {
    return (
      <div style={{ padding: '8px' }}>
        <Card>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <RobotOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
            <div style={{ marginTop: '16px' }}>
              <Text type="secondary">Запустите анализ для получения рекомендаций</Text>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const getFilteredRecommendations = () => {
    let recommendations = lastAnalysis.recommendations;

    if (filterType !== 'all') {
      recommendations = getRecommendationsByType(filterType as any);
    }

    if (sortBy === 'priority') {
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      recommendations = recommendations.sort((a, b) => 
        priorityOrder[b.priority] - priorityOrder[a.priority]
      );
    } else {
      recommendations = recommendations.sort((a, b) => a.type.localeCompare(b.type));
    }

    return recommendations;
  };

  const getPriorityIcon = (priority: string) => {
    const priorityData = PRIORITY_LEVELS[priority as keyof typeof PRIORITY_LEVELS];
    return priorityData ? priorityData.icon : '🔵';
  };

  const getTypeIcon = (type: string) => {
    const typeData = RECOMMENDATION_TYPES[type as keyof typeof RECOMMENDATION_TYPES];
    return typeData ? typeData.icon : '💡';
  };

  const getPriorityColor = (priority: string) => {
    const priorityData = PRIORITY_LEVELS[priority as keyof typeof PRIORITY_LEVELS];
    return priorityData ? priorityData.color : '#1890ff';
  };

  const getTypeColor = (type: string) => {
    const typeData = RECOMMENDATION_TYPES[type as keyof typeof RECOMMENDATION_TYPES];
    return typeData ? typeData.color : '#722ed1';
  };

  const nextAction = getNextRecommendedAction();
  const filteredRecommendations = getFilteredRecommendations();

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          <RobotOutlined style={{ marginRight: '8px' }} />
          AI Рекомендации
        </Title>

        {/* Next Recommended Action */}
        {nextAction && (
          <Card 
            size="small" 
            style={{ 
              marginBottom: '16px',
              backgroundColor: '#fff7e6',
              border: '2px solid #ffd591'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ThunderboltOutlined style={{ fontSize: '24px', color: '#fa8c16' }} />
              <div style={{ flex: 1 }}>
                <Text strong style={{ fontSize: '16px', color: '#fa8c16' }}>
                  Рекомендуемое действие
                </Text>
                <div style={{ fontSize: '14px', marginTop: '4px' }}>
                  {nextAction.action}
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                  {nextAction.description}
                </div>
              </div>
              <Button type="primary" size="small">
                Выполнить
              </Button>
            </div>
          </Card>
        )}

        {/* Filters */}
        <div style={{ marginBottom: '16px' }}>
          <Row gutter={[8, 8]}>
            <Col xs={12} sm={8}>
              <Button
                size="small"
                icon={<FilterOutlined />}
                onClick={() => setFilterType('all')}
                type={filterType === 'all' ? 'primary' : 'default'}
                style={{ width: '100%' }}
              >
                Все
              </Button>
            </Col>
            {Object.entries(RECOMMENDATION_TYPES).map(([key, type]) => (
              <Col key={key} xs={12} sm={8}>
                <Button
                  size="small"
                  onClick={() => setFilterType(key)}
                  type={filterType === key ? 'primary' : 'default'}
                  style={{ width: '100%' }}
                >
                  <span style={{ marginRight: '4px' }}>{type.icon}</span>
                  {type.label}
                </Button>
              </Col>
            ))}
          </Row>
        </div>

        {/* Sort Options */}
        <div style={{ marginBottom: '16px', textAlign: 'center' }}>
          <Space>
            <Button
              size="small"
              icon={<SortAscendingOutlined />}
              onClick={() => setSortBy('priority')}
              type={sortBy === 'priority' ? 'primary' : 'default'}
            >
              По приоритету
            </Button>
            <Button
              size="small"
              onClick={() => setSortBy('type')}
              type={sortBy === 'type' ? 'primary' : 'default'}
            >
              По типу
            </Button>
          </Space>
        </div>

        {/* Recommendations List */}
        <List
          dataSource={filteredRecommendations}
          renderItem={(recommendation) => (
            <Card 
              size="small" 
              style={{ 
                marginBottom: '8px',
                borderLeft: `4px solid ${getPriorityColor(recommendation.priority)}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ fontSize: '20px', marginTop: '4px' }}>
                  {getTypeIcon(recommendation.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Text strong style={{ fontSize: '14px' }}>
                      {recommendation.title}
                    </Text>
                    <Tag color={getPriorityColor(recommendation.priority)} style={{ fontSize: '10px' }}>
                      {getPriorityIcon(recommendation.priority)} {PRIORITY_LEVELS[recommendation.priority as keyof typeof PRIORITY_LEVELS].label}
                    </Tag>
                    <Tag color={getTypeColor(recommendation.type)} style={{ fontSize: '10px' }}>
                      {RECOMMENDATION_TYPES[recommendation.type as keyof typeof RECOMMENDATION_TYPES].label}
                    </Tag>
                  </div>
                  
                  <Text style={{ fontSize: '13px', display: 'block', marginBottom: '8px' }}>
                    {recommendation.description}
                  </Text>
                  
                  <div style={{ 
                    backgroundColor: '#f5f5f5', 
                    padding: '8px', 
                    borderRadius: '4px',
                    marginBottom: '8px'
                  }}>
                    <Text strong style={{ fontSize: '12px', color: '#1890ff' }}>
                      Действие: {recommendation.action}
                    </Text>
                  </div>
                  
                  <Row gutter={[8, 8]}>
                    <Col xs={12}>
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        <ClockCircleOutlined style={{ marginRight: '4px' }} />
                        {recommendation.timeframe}
                      </div>
                    </Col>
                    <Col xs={12}>
                      <div style={{ fontSize: '11px', color: '#52c41a' }}>
                        <CheckCircleOutlined style={{ marginRight: '4px' }} />
                        {recommendation.estimatedImpact}
                      </div>
                    </Col>
                  </Row>
                </div>
                <div>
                  <Button type="primary" size="small">
                    Выполнить
                  </Button>
                </div>
              </div>
            </Card>
          )}
        />

        {/* Summary Stats */}
        <Divider />
        <Row gutter={[16, 16]}>
          <Col xs={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff4d4f' }}>
                {getRecommendationsByPriority('critical').length}
              </div>
              <div style={{ fontSize: '11px', color: '#666' }}>Критические</div>
            </div>
          </Col>
          <Col xs={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#faad14' }}>
                {getRecommendationsByPriority('high').length}
              </div>
              <div style={{ fontSize: '11px', color: '#666' }}>Высокие</div>
            </div>
          </Col>
          <Col xs={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#52c41a' }}>
                {getRecommendationsByPriority('medium').length + getRecommendationsByPriority('low').length}
              </div>
              <div style={{ fontSize: '11px', color: '#666' }}>Остальные</div>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};
