import { useEffect, useState } from "react";
import axios from "axios";
import { Alert, Card, Descriptions, Flex, List, Spin } from "antd";
import { Link, useParams } from "react-router-dom";

const UserPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      <p>
        <Link to="/users">Back to users</Link>
      </p>
      <h2>{userName}</h2>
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
