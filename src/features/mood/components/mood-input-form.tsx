import React, { useState } from "react";
import {
  Card,
  Button,
  Typography,
  message,
  Row,
  Col,
  Input,
} from "antd";
import { CheckOutlined, MessageOutlined } from "@ant-design/icons";
import { useMoodMockData } from "../hooks/use-mood-mock-data";
import { MOOD_OPTIONS } from "../types";

const { Title, Text } = Typography;
const { TextArea } = Input;

export const MoodInputForm: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);
  const { addMood, getTodayMoods } = useMoodMockData();

  const todayMoods = getTodayMoods();
  const lastMood = todayMoods.length > 0 ? todayMoods[0] : null;

  const handleMoodSelect = (moodType: string) => {
    setSelectedMood(moodType);
    setShowComment(true);
  };

  const handleSubmit = () => {
    if (!selectedMood) {
      message.warning("Пожалуйста, выберите настроение");
      return;
    }

    addMood({
      mood: selectedMood as 'good' | 'normal' | 'bad',
      comment: comment.trim() || undefined,
    });

    message.success("✅ Настроение сохранено!");
    setSelectedMood("");
    setComment("");
    setShowComment(false);
  };

  const handleVoiceInput = () => {
    message.info("🎤 Голосовой ввод будет доступен в следующей версии");
  };

  const getMoodOption = (moodType: string) => {
    return MOOD_OPTIONS.find(option => option.value === moodType) || MOOD_OPTIONS[0];
  };

  return (
    <div style={{ padding: "8px" }}>
      <Card>
        <Title
          level={3}
          style={{
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "18px",
          }}
        >
          😊 Как ваше настроение?
        </Title>

        <div style={{ marginBottom: "16px" }}>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            Выберите смайлик, который лучше всего описывает ваше текущее настроение:
          </Text>
        </div>

        {/* Mood Selection */}
        <Row gutter={[16, 16]} style={{ marginBottom: "24px" }}>
          {MOOD_OPTIONS.map((mood) => {
            const isSelected = selectedMood === mood.value;
            return (
              <Col key={mood.value} xs={24} sm={8}>
                <Button
                  type={isSelected ? "primary" : "default"}
                  size="large"
                  onClick={() => handleMoodSelect(mood.value)}
                  style={{
                    width: "100%",
                    height: "120px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    backgroundColor: isSelected ? mood.color : undefined,
                    borderColor: isSelected ? mood.color : undefined,
                    color: isSelected ? "#fff" : undefined,
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                >
                  <div style={{ fontSize: "48px" }}>{mood.emoji}</div>
                  <div style={{ fontSize: "16px", fontWeight: 600 }}>
                    {mood.label}
                  </div>
                  <div style={{ fontSize: "12px", opacity: 0.8 }}>
                    {mood.description}
                  </div>
                </Button>
              </Col>
            );
          })}
        </Row>

        {/* Comment Section */}
        {showComment && (
          <div style={{ marginBottom: "16px" }}>
            <Text strong style={{ fontSize: "14px", marginBottom: "8px", display: "block" }}>
              💬 Комментарий (необязательно):
            </Text>
            <TextArea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Например: 'Было много стресса на работе' или 'Плохо спал ночью'"
              rows={3}
              style={{ fontSize: "14px" }}
            />
            <div style={{ marginTop: "8px", textAlign: "right" }}>
              <Button
                type="link"
                icon={<MessageOutlined />}
                onClick={handleVoiceInput}
                style={{ fontSize: "12px" }}
              >
                Голосовой ввод
              </Button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        {selectedMood && (
          <div style={{ textAlign: "center", marginBottom: "16px" }}>
            <Button
              type="primary"
              size="large"
              icon={<CheckOutlined />}
              onClick={handleSubmit}
              style={{
                height: "50px",
                fontSize: "16px",
                fontWeight: 600,
                minWidth: "200px",
              }}
            >
              Сохранить настроение
            </Button>
          </div>
        )}

        {/* Today's Moods */}
        {todayMoods.length > 0 && (
          <div style={{ marginTop: "16px" }}>
            <Text strong style={{ fontSize: "14px" }}>
              📅 Настроение сегодня:
            </Text>
            <div style={{ marginTop: "8px" }}>
              {todayMoods.map((mood) => {
                const moodOption = getMoodOption(mood.mood);
                return (
                  <div
                    key={mood.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 0",
                      borderBottom: "1px solid #f0f0f0",
                    }}
                  >
                    <span style={{ fontSize: "20px" }}>{moodOption.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 500 }}>
                        {moodOption.label}
                      </div>
                      {mood.comment && (
                        <div style={{ fontSize: "11px", color: "#666" }}>
                          {mood.comment}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: "11px", color: "#666" }}>
                      {new Date(mood.recordedAt).toLocaleTimeString('ru-RU', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Last Mood Reminder */}
        {lastMood && !todayMoods.length && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px",
              backgroundColor: "#f6ffed",
              border: "1px solid #b7eb8f",
              borderRadius: "8px",
            }}
          >
            <Text style={{ fontSize: "12px", color: "#52c41a" }}>
              💡 <strong>Последнее настроение:</strong> {getMoodOption(lastMood.mood).emoji} {getMoodOption(lastMood.mood).label}
              {lastMood.comment && ` - ${lastMood.comment}`}
            </Text>
          </div>
        )}

        {/* Health Tips */}
        <div
          style={{
            marginTop: "16px",
            padding: "12px",
            backgroundColor: "#f0f9ff",
            border: "1px solid #91d5ff",
            borderRadius: "8px",
          }}
        >
          <Text style={{ fontSize: "12px", color: "#1890ff" }}>
            💡 <strong>Совет:</strong> Настроение влияет на уровень сахара в крови. 
            Стресс и плохое настроение могут повышать глюкозу. 
            Регулярно отмечайте своё состояние для лучшего контроля диабета.
          </Text>
        </div>
      </Card>
    </div>
  );
};
