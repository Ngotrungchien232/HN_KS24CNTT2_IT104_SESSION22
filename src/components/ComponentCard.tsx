import React from "react";
import { Card, Button, Row, Col, Typography } from "antd";

const { Title, Paragraph } = Typography;

const ComponentCard: React.FC = () => {
  const products = [
    {
      id: 1,
      title: "MacBook Air 2018",
      description:
        "The reason I am selling the machine is because it is too much power for what I need",
      price: "30.000.000 ₫",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop&crop=center",
    },
    {
      id: 2,
      title: "MacBook Pro 2019",
      description:
        "The reason I am selling the machine is because it is too much power for what I need",
      price: "30.000.000 ₫",
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=200&fit=crop&crop=center",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Row gutter={[24, 24]} justify="center">
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={12} lg={12}>
            <Card
              hoverable
              style={{
                width: "100%",
                borderRadius: 8,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                border: "1px solid #f0f0f0",
              }}
              cover={
                <img
                  alt={product.title}
                  src={product.image}
                  style={{
                    height: 180,
                    objectFit: "cover",
                    borderRadius: "8px 8px 0 0",
                  }}
                />
              }
            >
              <div style={{ textAlign: "center" }}>
                <Title level={4} style={{ marginBottom: 12, fontSize: "18px" }}>
                  {product.title}
                </Title>
                <Paragraph
                  style={{
                    marginBottom: 16,
                    color: "#666",
                    fontSize: "13px",
                    lineHeight: "1.4",
                    textAlign: "left",
                  }}
                >
                  {product.description}
                </Paragraph>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Button type="primary" size="small">
                    Xem chi tiết
                  </Button>
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: "#1890ff",
                    }}
                  >
                    {product.price}
                  </span>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ComponentCard;
