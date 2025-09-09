import React from "react";
import { Alert, Space } from "antd";

const ComponentAlerts: React.FC = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        <Alert
          message="Thêm tài khoản thành công."
          type="success"
          closable
          style={{ textAlign: "left" }}
        />
        <Alert
          message="Thêm mới tài khoản thất bại."
          type="error"
          closable
          style={{ textAlign: "left" }}
        />
        <Alert
          message="Tên không được để trống."
          type="warning"
          closable
          style={{ textAlign: "left" }}
        />
      </Space>
    </div>
  );
};

export default ComponentAlerts;
