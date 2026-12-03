import React, { useState, useEffect } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Row from "react-bootstrap/Row";
import axios from "axios";
import { Flex, Card, Pagination } from "antd";
import {
  HeartOutlined,
  ShareAltOutlined,
  EditOutlined,
} from "@ant-design/icons";

export default function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const result = await axios.get("http://localhost:3000/users", {
          params: { page, limit: pageSize },
        });

        setUsers(result.data);
        setTotal(Number(result.headers["x-total-count"]));

        console.log("Result: ", result.data);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, [page, pageSize]);

  console.log(users.length);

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
      <Pagination
        current={page}
        total={total}
        showTotal={(total, range) =>
          `${range[0]}-${range[1]} of ${total} items`
        }
        pageSize={pageSize}
        onChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
      />
    </div>
  );
}
