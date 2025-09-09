import React from "react";
import { Input, Space } from "antd";

const ComponentInput: React.FC = () => {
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
      <Space direction="vertical" size="middle">
        <Input size="large" placeholder="Input cỡ lớn" style={{ width: 300 }} />
        <Input
          size="middle"
          placeholder="Input cỡ trung bình"
          style={{ width: 300 }}
        />
        <Input size="small" placeholder="Input cỡ bé" style={{ width: 300 }} />
      </Space>
    </div>
  );
};

export default ComponentInput;
