import React, { useState, useEffect } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Row from "react-bootstrap/Row";
import axios from "axios";
import { List, Flex, Tag } from "antd";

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

  return (
    <div className="container pt-5 pb-5">
      <h2>Users Page</h2>
      <List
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
      </CardGroup>
    </div>
  );
}
