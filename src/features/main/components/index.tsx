import { Button } from "antd";
import {
  MedicineBoxOutlined,
  DashboardOutlined,
  CoffeeOutlined,
  SmileOutlined,
  HeartOutlined,
  UserOutlined,
  RobotOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

export const MainPageButton = () => {
  const navigate = useNavigate();

  const buttonStyle = {
    height: 140,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "none",
    fontWeight: 600,
    fontSize: 16,
    borderRadius: 12,
    color: "#fff",
  };

  const iconStyle = {
    fontSize: 36,
    marginBottom: 8,
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 12,
        width: "100%",
      }}
    >
      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#FFD600" }}
        onClick={() => navigate("/medicine")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <MedicineBoxOutlined style={iconStyle} />
          Лекарства
        </div>
      </Button>

      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#FF3D00" }}
        onClick={() => navigate("/sugar-measurement")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <DashboardOutlined style={iconStyle} />
          Измерение сахара
        </div>
      </Button>

      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#4CAF50" }}
        onClick={() => navigate("/eating")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <CoffeeOutlined style={iconStyle} />
          Приём пищи
        </div>
      </Button>

      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#03A9F4" }}
        onClick={() => navigate("/activity")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <SmileOutlined style={iconStyle} />
          Активность
        </div>
      </Button>

      {/* Oxirgi qator: Настроение + Профиль yonma-yon */}
      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#9C27B0" }}
        onClick={() => navigate("/mood")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <HeartOutlined style={iconStyle} />
          Настроение
        </div>
      </Button>

      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#607D8B" }}
        onClick={() => navigate("/profile")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <UserOutlined style={iconStyle} />
          Профиль
        </div>
      </Button>
      <Button
        type="primary"
        style={{ ...buttonStyle, background: "#1677ff" }}
        onClick={() => navigate("/statistics")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <RobotOutlined style={iconStyle} />
          GlucareAI
        </div>
      </Button>
    </div>
  );
};
