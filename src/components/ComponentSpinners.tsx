import React from "react";
import { Space, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const ComponentSpinners: React.FC = () => {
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
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <div style={{ marginBottom: "20px" }}>
          <Spin
            indicator={
              <LoadingOutlined
                style={{
                  fontSize: 24,
                  color: "#1890ff",
                }}
                spin
              />
            }
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <Spin
            indicator={
              <LoadingOutlined
                style={{
                  fontSize: 24,
                  color: "#8c8c8c",
                }}
                spin
              />
            }
          />
        </div>
        <div>
          <Spin
            indicator={
              <LoadingOutlined
                style={{
                  fontSize: 24,
                  color: "#52c41a",
                }}
                spin
              />
            }
          />
        </div>
      </Space>
    </div>
  );
};

export default ComponentSpinners;
