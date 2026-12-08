import { useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Card,
  Descriptions,
  Flex,
  List,
  Spin,
  Button,
  message,
  Popconfirm,
} from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { Link, useNavigate, useParams } from "react-router-dom";

const UserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [messageApi, messageContextHolder] = message.useMessage();

  useEffect(() => {
    const controller = new AbortController();

    const getUser = async () => {
      setLoading(true);
      setError("");
      setUser(null);

      try {
        const result = await axios.get(`http://localhost:3000/users/${id}`, {
          signal: controller.signal,
        });
        setUser(result.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.data?.error ?? "Could not load user");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getUser();
    return () => controller.abort();
  }, [id]);

  const deleteUser = async (user) => {
    try {
      await axios.delete(`http://localhost:3000/users/${user._id}`);
      navigate("/users");
    } catch (err) {
      messageApi.error(err.response?.data?.error ?? "Could not delete user");
    }
  };

  if (loading) {
    return (
      <Flex justify="center" className="container pt-5 pb-5">
        <Spin />
      </Flex>
    );
  }

  if (error) {
    return (
      <div className="container pt-5 pb-5">
        <Alert type="error" showIcon message={error} />
        <Link to="/users">Back to users</Link>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userName = user.nome ?? user.name ?? "User";
  const topRatedAnimes = user.topRatedAnimes ?? [];

  return (
    <main className="container pt-5 pb-5">
      {messageContextHolder}
      <p>
        <Link to="/users">Back to users</Link>
      </p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>{userName}</h2>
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
            aria-label={`Delete ${userName}`}
            icon={<DeleteOutlined />}
          />
        </Popconfirm>
      </div>
      <Descriptions bordered column={{ xs: 1, sm: 2 }}>
        <Descriptions.Item label="Email">{user.email ?? "-"}</Descriptions.Item>
        <Descriptions.Item label="Age">{user.idade ?? "-"}</Descriptions.Item>
        <Descriptions.Item label="City">{user.cidade ?? "-"}</Descriptions.Item>
        <Descriptions.Item label="District">
          {user.distrito ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Country">
          {user.pais ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Registered">
          {user.data_registo ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Status">
          {user.activo === undefined
            ? "-"
            : user.activo
              ? "Active"
              : "Inactive"}
        </Descriptions.Item>
      </Descriptions>

      <h3 className="mt-4">Top rated anime</h3>
      <List
        dataSource={topRatedAnimes}
        locale={{ emptyText: "No rated anime found" }}
        renderItem={(anime) => (
          <List.Item>
            <Card title={anime.titulo} style={{ width: "100%" }}>
              <p>Rating: {anime.nota}</p>
              {anime.comentario && <p>Review: {anime.comentario}</p>}
              {anime.data && <p>Date: {anime.data}</p>}
              <p>
                {[anime.genero, anime.ano_lancamento, anime.estudio]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </Card>
          </List.Item>
        )}
      />
    </main>
  );
};

export default UserPage;
