import React from "react";
import { Alert, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const ComponentToast: React.FC = () => {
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
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <Alert
          message="Cảnh báo"
          description="Lỗi kết nối máy chủ."
          type="warning"
          showIcon
          closable
          closeIcon={<CloseOutlined />}
          style={{
            minWidth: "300px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        />
      </div>
    </div>
  );
};

export default ComponentToast;
