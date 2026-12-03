import React, { useState, useEffect } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Row from "react-bootstrap/Row";
import axios from "axios";
import { Flex, Card } from "antd";
import {
  HeartOutlined,
  ShareAltOutlined,
  EditOutlined,
} from "@ant-design/icons";

export default function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getUsers = async () => {
      try {
        const result = await axios.get(
          "http://localhost:3000/users?page=1&limit=20",
        );

        setUsers(result.data);

        console.log("Result: ", result.data);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, []);

  const actions = [
    <HeartOutlined key="heart" style={{ color: "#ff6b6b" }} />,
    <ShareAltOutlined key="share" style={{ color: "#4ecdc4" }} />,
    <EditOutlined key="edit" style={{ color: "#45b7d1" }} />,
  ];

  return (
    <div className="container pt-5 pb-5">
      <h2>Users Page8</h2>
      <Flex gap="medium" style={{ flexWrap: "wrap" }}>
        {users.map((user) => (
          <Card
            key={user._id}
            title={user.name}
            style={{ width: 300 }}
            actions={actions}
          >
            <p>Email: {user.email}</p>
            <p>Age: {user.idade}</p>
            <p>Address: {user.address}</p>
            {user.status && <p>Status: {user.status}</p>}
          </Card>
        ))}
      </Flex>
      {/* <List
        dataSource={users}
        renderItem={(item) => (
          <List.Item key={item._id}>
            <Flex gap="middle" align="center">
              <span style={{ flex: "0 0 100px" }}>{item.name}</span>
              <span style={{ flex: "0 0 220px" }}>{item.email}</span>
              <span style={{ flex: "0 0 480px" }}>{item.address}</span>
              {item.status && (
                <Tag color={item.status === "Active" ? "green" : "default"}>
                  {item.status}
                </Tag>
              )}
            </Flex>
          </List.Item>
        )}
      />

      <CardGroup>
        <Row xs={1} md={2} className="d-flex justify-content-around"></Row>
      </CardGroup> */}
    </div>
  );
}
