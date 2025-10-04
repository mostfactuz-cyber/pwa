import { useState } from "react";
import { Tabs } from "antd";
import {
  PlusOutlined,
  HistoryOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { MealInputForm } from "./meal-input-form";
import { MealHistory } from "./meal-history";
import { MealStatistics } from "./meal-statistics";

export const IndexEating = () => {
  const [activeTab, setActiveTab] = useState("input");

  const tabItems = [
    {
      key: "input",
      label: (
        <span>
          <PlusOutlined />
          Добавить
        </span>
      ),
      children: <MealInputForm />,
    },
    {
      key: "history",
      label: (
        <span>
          <HistoryOutlined />
          История
        </span>
      ),
      children: <MealHistory />,
    },
    {
      key: "statistics",
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <MealStatistics />,
    },
  ];

  return (
    <div style={{ minHeight: "calc(100vh - 200px)" }}>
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
    </div>
  );
};
