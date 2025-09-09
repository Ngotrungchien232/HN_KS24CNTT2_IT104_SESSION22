import React from "react";
import { Dropdown, Button } from "antd";
import type { MenuProps } from "antd";

const ComponentDropdown: React.FC = () => {
  const items: MenuProps["items"] = [
    {
      key: "1",
      label: "Cài đặt",
    },
    {
      key: "2",
      label: "Đổi mật khẩu",
    },
    {
      key: "3",
      label: "Đăng xuất",
    },
  ];

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    console.log("click", e);
  };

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
      <Dropdown
        menu={{
          items,
          onClick: handleMenuClick,
        }}
        placement="bottomLeft"
        arrow
      >
        <Button
          style={{
            height: "40px",
            padding: "0 16px",
            borderRadius: "6px",
            border: "1px solid #d9d9d9",
            backgroundColor: "white",
            color: "#000",
            fontSize: "14px",
            fontWeight: "normal",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minWidth: "200px",
          }}
        >
          Nguyễn Văn Nam
          <span style={{ marginLeft: "8px", fontSize: "12px" }}>▼</span>
        </Button>
      </Dropdown>
    </div>
  );
};

export default ComponentDropdown;
