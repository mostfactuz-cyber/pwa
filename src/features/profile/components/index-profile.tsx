import { useState } from "react";
import { Tabs } from "antd";
import {
  UserOutlined,
  SettingOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { ProfileInfo } from "./profile-info";
import { ProfileSettings } from "./profile-settings";
import { ProfileStatistics } from "./profile-statistics";

export const IndexProfile = () => {
  const [activeTab, setActiveTab] = useState("info");

  const tabItems = [
    {
      key: "info",
      label: (
        <span>
          <UserOutlined />
          Профиль
        </span>
      ),
      children: <ProfileInfo />,
    },
    {
      key: "settings",
      label: (
        <span>
          <SettingOutlined />
          Настройки
        </span>
      ),
      children: <ProfileSettings />,
    },
    {
      key: "statistics",
      label: (
        <span>
          <BarChartOutlined />
          Статистика
        </span>
      ),
      children: <ProfileStatistics />,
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
