import { useState } from "react";
import { Tabs } from "antd";
import {
  PlusOutlined,
  HistoryOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { ActivityQuickAdd } from "./activity-quick-add";
import { ActivityHistory } from "./activity-history";
import { ActivityStatistics } from "./activity-statistics";

export const IndexActivity = () => {
  const [activeTab, setActiveTab] = useState("quick");

  const tabItems = [
    {
      key: "quick",
      label: (
        <span>
          <PlusOutlined />
          Быстро
        </span>
      ),
      children: <ActivityQuickAdd />,
    },
    {
      key: "history",
      label: (
        <span>
          <HistoryOutlined />
          История
        </span>
      ),
      children: <ActivityHistory />,
    },
    {
      key: "statistics",
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <ActivityStatistics />,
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
