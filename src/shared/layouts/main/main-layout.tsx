import React from "react";
import { Layout, Grid } from "antd";
import { Outlet } from "react-router-dom";
import MobileNavigator from "../../components/mobile-navigator";

const { Header, Content } = Layout;
const { useBreakpoint } = Grid;

const MobileLayout: React.FC = () => {
  const screens = useBreakpoint();
  const isMobile = !screens.md; // md < 768px bo'lsa — mobile

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Header */}
      <Header
        style={{
          background: "#1677ff",
          color: "#fff",
          textAlign: "center",
          fontSize: 20,
          fontWeight: 600,
        }}
      ></Header>
      {/* Content */}
      <div style={{ textAlign: "center", marginTop: -56 }}>
        <img src={"/logo.png"} alt="logo" style={{ width: 200 }} />
      </div>
      <Content
        style={{
          padding: isMobile ? "8px" : "16px",
          marginBottom: isMobile ? 80 : 0,
          minHeight: isMobile ? "calc(100vh - 140px)" : "calc(100vh - 200px)",
        }}
      >
        <Outlet />
      </Content>
      {/* Mobile Navigator */}
      {isMobile && <MobileNavigator />}
    </Layout>
  );
};

export default MobileLayout;
