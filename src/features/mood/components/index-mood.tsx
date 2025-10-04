import { useState } from "react";
import { Tabs } from "antd";
import {
  SmileOutlined,
  HistoryOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { MoodInputForm } from "./mood-input-form";
import { MoodHistory } from "./mood-history";
import { MoodStatistics } from "./mood-statistics";

export const IndexMood = () => {
  const [activeTab, setActiveTab] = useState("input");

  const tabItems = [
    {
      key: "input",
      label: (
        <span>
          <SmileOutlined />
          Настроение
        </span>
      ),
      children: <MoodInputForm />,
    },
    {
      key: "history",
      label: (
        <span>
          <HistoryOutlined />
          История
        </span>
      ),
      children: <MoodHistory />,
    },
    {
      key: "statistics",
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <MoodStatistics />,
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
