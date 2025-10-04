import { useState } from "react";
import { Tabs, Button, Typography, Card, message, Spin, Row, Col } from "antd";
import {
  RobotOutlined,
  LineChartOutlined,
  BulbOutlined,
  ThunderboltOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { GlucoseChart } from "./glucose-chart";
import { AIRecommendations } from "./ai-recommendations";
import { AIAnalysis } from "./ai-analysis";
import { useGlucareAIMockData } from "../hooks/use-glucare-ai-mock-data";

const { Title, Text } = Typography;

export const IndexGlucareAI = () => {
  const [activeTab, setActiveTab] = useState("chart");
  const { isAnalyzing, lastAnalysis, analyzeData } = useGlucareAIMockData();

  const handleAnalyze = async () => {
    try {
      await analyzeData();
      message.success("🤖 AI анализ завершён! Получены новые рекомендации.");
    } catch (error) {
      message.error("Ошибка при анализе данных");
    }
  };

  const tabItems = [
    {
      key: "chart",
      label: (
        <span>
          <LineChartOutlined />
          График
        </span>
      ),
      children: <GlucoseChart />,
    },
    {
      key: "recommendations",
      label: (
        <span>
          <ThunderboltOutlined />
          Рекомендации
        </span>
      ),
      children: <AIRecommendations />,
    },
    {
      key: "analysis",
      label: (
        <span>
          <BulbOutlined />
          Анализ
        </span>
      ),
      children: <AIAnalysis />,
    },
  ];

  return (
    <div style={{ minHeight: "calc(100vh - 200px)" }}>
      {/* AI Header */}
      <Card style={{ marginBottom: "16px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div style={{ textAlign: "center", color: "white" }}>
          <RobotOutlined style={{ fontSize: "48px", marginBottom: "16px" }} />
          <Title level={2} style={{ color: "white", margin: 0, fontSize: "24px" }}>
            GlucareAI
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
            Умный помощник для контроля диабета
          </Text>
          
          <div style={{ marginTop: "16px" }}>
            <Button
              type="primary"
              size="large"
              icon={<ReloadOutlined />}
              loading={isAnalyzing}
              onClick={handleAnalyze}
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                borderColor: "rgba(255,255,255,0.3)",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {isAnalyzing ? "Анализирую данные..." : "Запустить AI анализ"}
            </Button>
          </div>

          {lastAnalysis && (
            <div style={{ marginTop: "12px", fontSize: "12px", opacity: 0.8 }}>
              Последний анализ: {new Date(lastAnalysis.timestamp).toLocaleString()}
            </div>
          )}
        </div>
      </Card>

      {/* Quick Stats */}
      {lastAnalysis && (
        <Card size="small" style={{ marginBottom: "16px" }}>
          <Row gutter={[16, 16]}>
            <Col xs={8}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#1890ff" }}>
                  {lastAnalysis.analysis.currentStatus.glucose}
                </div>
                <div style={{ fontSize: "11px", color: "#666" }}>Текущий сахар</div>
              </div>
            </Col>
            <Col xs={8}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#52c41a" }}>
                  {lastAnalysis.analysis.currentStatus.timeInRange}%
                </div>
                <div style={{ fontSize: "11px", color: "#666" }}>Время в диапазоне</div>
              </div>
            </Col>
            <Col xs={8}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#fa8c16" }}>
                  {lastAnalysis.recommendations.length}
                </div>
                <div style={{ fontSize: "11px", color: "#666" }}>Рекомендаций</div>
              </div>
            </Col>
          </Row>
        </Card>
      )}

      {/* Main Content */}
      {isAnalyzing ? (
        <Card>
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <div style={{ marginTop: "16px" }}>
              <Title level={4} style={{ color: "#1890ff" }}>
                AI анализирует ваши данные...
              </Title>
              <Text type="secondary">
                Анализируем уровень сахара, активность, питание и настроение
              </Text>
            </div>
          </div>
        </Card>
      ) : (
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          size="large"
          centered
          tabBarStyle={{
            marginBottom: 0,
            backgroundColor: "#fff",
            padding: "0 8px",
          }}
        />
      )}

      {/* AI Info */}
      <Card size="small" style={{ marginTop: "16px", backgroundColor: "#f0f9ff" }}>
        <div style={{ textAlign: "center" }}>
          <Text style={{ fontSize: "12px", color: "#1890ff" }}>
            🤖 <strong>GlucareAI</strong> использует машинное обучение для анализа ваших данных и 
            предоставления персонализированных рекомендаций по контролю диабета. 
            Результаты не заменяют консультацию врача.
          </Text>
        </div>
      </Card>
    </div>
  );
};
