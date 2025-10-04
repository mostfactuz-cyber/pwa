import React from 'react';
import { Card, Row, Col, Statistic, Progress, Typography, List, Tag, Avatar } from 'antd';
import { 
  CalendarOutlined,
  MedicineBoxOutlined,
  HeartOutlined,
  CoffeeOutlined,
  SmileOutlined,
  TrophyOutlined,
  FireOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { useProfileMockData } from '../hooks/use-profile-mock-data';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

export const ProfileStatistics: React.FC = () => {
  const { getStatistics, getRecentAchievements, getAchievementsByCategory } = useProfileMockData();
  const statistics = getStatistics();
  const recentAchievements = getRecentAchievements(5);

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#faad14';
    return '#ff4d4f';
  };

  const getHealthScoreText = (score: number) => {
    if (score >= 80) return 'Отлично';
    if (score >= 60) return 'Хорошо';
    if (score >= 40) return 'Удовлетворительно';
    return 'Требует внимания';
  };

  const getMoodTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return '📈';
      case 'declining':
        return '📉';
      default:
        return '➡️';
    }
  };

  const getMoodTrendText = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'Улучшается';
      case 'declining':
        return 'Ухудшается';
      default:
        return 'Стабильно';
    }
  };

  const getAchievementIcon = (category: string) => {
    switch (category) {
      case 'medicine':
        return <MedicineBoxOutlined style={{ color: '#1890ff' }} />;
      case 'sugar':
        return <HeartOutlined style={{ color: '#ff4d4f' }} />;
      case 'eating':
        return <CoffeeOutlined style={{ color: '#52c41a' }} />;
      case 'activity':
        return <SmileOutlined style={{ color: '#fa8c16' }} />;
      case 'mood':
        return <SmileOutlined style={{ color: '#722ed1' }} />;
      default:
        return <TrophyOutlined style={{ color: '#faad14' }} />;
    }
  };

  const getCategoryStats = () => {
    const categories = ['medicine', 'sugar', 'eating', 'activity', 'mood', 'general'];
    return categories.map(category => {
      const achievements = getAchievementsByCategory(category);
      return {
        category,
        count: achievements.length,
        icon: getAchievementIcon(category),
        name: getCategoryName(category),
      };
    }).filter(stat => stat.count > 0);
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'medicine':
        return 'Лекарства';
      case 'sugar':
        return 'Сахар';
      case 'eating':
        return 'Питание';
      case 'activity':
        return 'Активность';
      case 'mood':
        return 'Настроение';
      case 'general':
        return 'Общие';
      default:
        return category;
    }
  };

  return (
    <div style={{ padding: '8px' }}>
      <Card>
        <Title level={3} style={{ marginBottom: '16px', fontSize: '18px' }}>
          📊 Статистика профиля
        </Title>

        {/* Overall Statistics */}
        <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Дней в приложении"
                value={statistics.totalDays}
                prefix={<CalendarOutlined style={{ color: '#1890ff', fontSize: '16px' }} />}
                valueStyle={{ color: '#1890ff', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Соблюдение лекарств"
                value={statistics.medicineAdherence}
                precision={1}
                suffix="%"
                prefix={<MedicineBoxOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
                valueStyle={{ color: '#52c41a', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Средний сахар"
                value={statistics.averageSugar}
                precision={1}
                suffix="ммоль/л"
                prefix={<HeartOutlined style={{ color: '#ff4d4f', fontSize: '16px' }} />}
                valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Серия дней"
                value={statistics.streakDays}
                prefix={<FireOutlined style={{ color: '#fa8c16', fontSize: '16px' }} />}
                valueStyle={{ color: '#fa8c16', fontSize: '18px' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Activity Statistics */}
        <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Приёмов пищи"
                value={statistics.totalMeals}
                prefix={<CoffeeOutlined style={{ color: '#52c41a', fontSize: '16px' }} />}
                valueStyle={{ color: '#52c41a', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Активностей"
                value={statistics.totalActivities}
                prefix={<SmileOutlined style={{ color: '#fa8c16', fontSize: '16px' }} />}
                valueStyle={{ color: '#fa8c16', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <Statistic
                title="Достижений"
                value={statistics.achievements.length}
                prefix={<TrophyOutlined style={{ color: '#faad14', fontSize: '16px' }} />}
                valueStyle={{ color: '#faad14', fontSize: '18px' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={8} md={6}>
            <Card style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>
                  {getMoodTrendIcon(statistics.moodTrend)}
                </span>
                <div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Тренд настроения</div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>
                    {getMoodTrendText(statistics.moodTrend)}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Health Score */}
        <Card style={{ marginBottom: '16px', textAlign: 'center' }}>
          <Title level={4} style={{ fontSize: '16px', marginBottom: '16px' }}>
            Индекс здоровья
          </Title>
          <div style={{ marginBottom: '16px' }}>
            <Progress
              type="circle"
              percent={85}
              strokeColor={getHealthScoreColor(85)}
              size={120}
              format={() => (
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: getHealthScoreColor(85) }}>
                    85
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {getHealthScoreText(85)}
                  </div>
                </div>
              )}
            />
          </div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            Основано на соблюдении лекарств, контроле сахара и активности
          </Text>
        </Card>

        {/* Achievements by Category */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Достижения по категориям
        </Title>
        <Row gutter={[8, 8]} style={{ marginBottom: '16px' }}>
          {getCategoryStats().map((stat) => (
            <Col key={stat.category} xs={12} sm={8} md={6}>
              <Card size="small" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '20px', marginBottom: '8px' }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 500, marginBottom: '4px' }}>
                  {stat.name}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1890ff' }}>
                  {stat.count}
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Recent Achievements */}
        <Title level={4} style={{ marginBottom: '12px', fontSize: '16px' }}>
          Последние достижения
        </Title>
        <List
          dataSource={recentAchievements}
          renderItem={(achievement) => (
            <Card size="small" style={{ marginBottom: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Avatar
                  size={40}
                  style={{ backgroundColor: achievement.color }}
                  icon={<span style={{ fontSize: '16px' }}>{achievement.icon}</span>}
                />
                <div style={{ flex: 1 }}>
                  <Text strong style={{ fontSize: '14px' }}>{achievement.title}</Text>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                    {achievement.description}
                  </div>
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '4px' }}>
                    {dayjs(achievement.unlockedAt).format('DD.MM.YYYY')}
                  </div>
                </div>
                <Tag color={achievement.color} style={{ fontSize: '10px' }}>
                  {getCategoryName(achievement.category)}
                </Tag>
              </div>
            </Card>
          )}
        />

        {/* Last Login */}
        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            textAlign: 'center',
          }}
        >
          <ClockCircleOutlined style={{ marginRight: '8px', color: '#666' }} />
          <Text type="secondary" style={{ fontSize: '12px' }}>
            Последний вход: {dayjs(statistics.lastLogin).format('DD.MM.YYYY HH:mm')}
          </Text>
        </div>
      </Card>
    </div>
  );
};
