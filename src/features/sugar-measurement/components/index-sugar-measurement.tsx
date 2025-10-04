import { useState } from "react";
import { Tabs } from "antd";
import {
  PlusOutlined,
  HistoryOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { SugarInputForm } from "./sugar-input-form";
import { SugarHistory } from "./sugar-history";
import { SugarStatistics } from "./sugar-statistics";

export const IndexSugarMeasurement = () => {
  const [activeTab, setActiveTab] = useState("input");

  const tabItems = [
    {
      key: "input",
      label: (
        <span>
          <PlusOutlined />
          Измерение
        </span>
      ),
      children: <SugarInputForm />,
    },
    {
      key: "history",
      label: (
        <span>
          <HistoryOutlined />
          История
        </span>
      ),
      children: <SugarHistory />,
    },
    {
      key: "statistics",
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <SugarStatistics />,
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
