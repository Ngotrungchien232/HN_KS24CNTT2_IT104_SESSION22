import React from "react";
import { Button, Space } from "antd";

const ComponentButton: React.FC = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px 20px",
        width: "100%",
        boxSizing: "border-box",
        display: "block",
        position: "relative",
        clear: "both",
      }}
    >
      <Space wrap>
        <Button type="primary">Lưu</Button>
        <Button>Hủy</Button>
        <Button
          type="primary"
          style={{ backgroundColor: "#52c41a", borderColor: "#52c41a" }}
        >
          Thành công
        </Button>
        <Button
          type="primary"
          style={{ backgroundColor: "#faad14", borderColor: "#faad14" }}
        >
          Cảnh báo
        </Button>
        <Button
          type="primary"
          style={{ backgroundColor: "#ff4d4f", borderColor: "#ff4d4f" }}
        >
          Báo lỗi
        </Button>
        <Button
          type="primary"
          style={{ backgroundColor: "#13c2c2", borderColor: "#13c2c2" }}
        >
          Thông tin
        </Button>
        <Button type="link">Đường dẫn</Button>
      </Space>
    </div>
  );
};

export default ComponentButton;
