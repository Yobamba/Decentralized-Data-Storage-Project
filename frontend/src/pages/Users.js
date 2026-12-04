import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Flex,
  Card,
  Pagination,
  Button,
  Input,
  InputNumber,
  Switch,
  message,
  Popconfirm,
} from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

export default function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [messageApi, messageContextHolder] = message.useMessage();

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
  }, [page, pageSize, refreshKey]);

  const startEditing = (user) => {
    setEditingUserId(user._id);
    setEditValues({
      nome: user.nome ?? "",
      email: user.email ?? "",
      idade: user.idade,
      cidade: user.cidade ?? "",
      distrito: user.distrito ?? "",
      pais: user.pais ?? "",
      data_registo: user.data_registo ?? "",
      activo: user.activo ?? false,
    });
  };

  const saveUser = async () => {
    setSaving(true);
    try {
      await axios.put(
        `http://localhost:3000/users/${editingUserId}`,
        editValues,
      );
      setEditingUserId(null);
      setRefreshKey((key) => key + 1);
      messageApi.success("User updated");
    } catch (err) {
      messageApi.error(err.response?.data?.error ?? "Could not update user");
    } finally {
      setSaving(false);
    }
  };

  const deleteUser = async (user) => {
    try {
      await axios.delete(`http://localhost:3000/users/${user._id}`);
      messageApi.success("User deleted");

      if (users.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        setRefreshKey((key) => key + 1);
      }
    } catch (err) {
      messageApi.error(err.response?.data?.error ?? "Could not delete user");
    }
  };

  return (
    <div className="container pt-5 pb-5">
      {messageContextHolder}
      <h2>Users Page8</h2>
      <Flex gap="medium" style={{ flexWrap: "wrap" }}>
        {users.map((user) => (
          <Card
            key={user._id}
            className="user-card"
            title={<Link to={`/users/${user._id}`}>{user.nome}</Link>}
            style={{ width: 300 }}
            actions={[
              <Button
                key="edit"
                type="text"
                aria-label={`Edit ${user.nome}`}
                icon={<EditOutlined style={{ color: "#45b7d1" }} />}
                onClick={() => startEditing(user)}
              />,
              <Popconfirm
                key="delete"
                title={`Delete ${user.nome}?`}
                description="This action cannot be undone."
                okText="Delete"
                okButtonProps={{ danger: true }}
                onConfirm={() => deleteUser(user)}
              >
                <Button
                  type="text"
                  danger
                  aria-label={`Delete ${user.nome}`}
                  icon={<DeleteOutlined />}
                />
              </Popconfirm>,
            ]}
          >
            {editingUserId === user._id ? (
              <Flex vertical gap="small">
                <Input
                  aria-label="nome"
                  placeholder="nome"
                  value={editValues.nome}
                  onChange={(event) =>
                    setEditValues({ ...editValues, nome: event.target.value })
                  }
                />
                <Input
                  aria-label="Email"
                  placeholder="Email"
                  value={editValues.email}
                  onChange={(event) =>
                    setEditValues({ ...editValues, email: event.target.value })
                  }
                />
                <InputNumber
                  aria-label="Age"
                  placeholder="Age"
                  min={0}
                  style={{ width: "100%" }}
                  value={editValues.idade}
                  onChange={(idade) => setEditValues({ ...editValues, idade })}
                />
                <Input
                  aria-label="City"
                  placeholder="City"
                  value={editValues.cidade}
                  onChange={(event) =>
                    setEditValues({ ...editValues, cidade: event.target.value })
                  }
                />
                <Input
                  aria-label="District"
                  placeholder="District"
                  value={editValues.distrito}
                  onChange={(event) =>
                    setEditValues({
                      ...editValues,
                      distrito: event.target.value,
                    })
                  }
                />
                <Input
                  aria-label="Country"
                  placeholder="Country"
                  value={editValues.pais}
                  onChange={(event) =>
                    setEditValues({ ...editValues, pais: event.target.value })
                  }
                />
                <Input
                  aria-label="Registration date"
                  type="date"
                  value={editValues.data_registo}
                  onChange={(event) =>
                    setEditValues({
                      ...editValues,
                      data_registo: event.target.value,
                    })
                  }
                />
                <Flex align="center" gap="small">
                  <Switch
                    aria-label="Active"
                    checked={editValues.activo}
                    onChange={(activo) =>
                      setEditValues({ ...editValues, activo })
                    }
                  />
                  Active
                </Flex>
                <Flex gap="small">
                  <Button type="primary" loading={saving} onClick={saveUser}>
                    Save
                  </Button>
                  <Button onClick={() => setEditingUserId(null)}>Cancel</Button>
                </Flex>
              </Flex>
            ) : (
              <>
                <p>Email: {user.email}</p>
                <p>Age: {user.idade}</p>
                <p>
                  Address:{" "}
                  {[user.cidade, user.distrito, user.pais]
                    .filter(Boolean)
                    .join(", ") || user.address}
                </p>
                {user.activo !== undefined && (
                  <p>Status: {user.activo ? "Active" : "Inactive"}</p>
                )}
              </>
            )}
          </Card>
        ))}
      </Flex>
      <Pagination
        style={{ padding: "16px 0" }}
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
