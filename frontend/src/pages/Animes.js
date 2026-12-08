import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Card,
  Flex,
  Form,
  Input,
  InputNumber,
  message,
  Pagination,
  Popconfirm,
  Tooltip,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  FolderAddOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

const Animes = () => {
  const [anime, setAnime] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);
  const [editingAnimeId, setEditingAnimeId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createFormVisible, setCreateFormVisible] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [messageApi, messageContextHolder] = message.useMessage();
  const [createForm] = Form.useForm();

  useEffect(() => {
    const getAnime = async () => {
      try {
        const result = await axios.get("http://localhost:3000/anime", {
          params: { page, limit: pageSize },
        });

        setAnime(result.data);
        setTotal(Number(result.headers["x-total-count"]));
      } catch (error) {
        messageApi.error(error.response?.data?.error ?? "Could not load anime");
      }
    };

    getAnime();
  }, [page, pageSize, refreshKey, messageApi]);

  const startEditing = (item) => {
    setEditingAnimeId(item._id);
    setEditValues({
      titulo: item.titulo ?? "",
      genero: item.genero ?? "",
      ano_lancamento: item.ano_lancamento,
      estudio: item.estudio ?? "",
      episodios: item.episodios,
      classificacao_imdb: item.classificacao_imdb,
      idioma_original: item.idioma_original ?? "",
      popularidade: item.popularidade ?? "",
    });
  };

  const saveAnime = async () => {
    setSaving(true);
    try {
      await axios.put(
        `http://localhost:3000/anime/${editingAnimeId}`,
        editValues,
      );
      setEditingAnimeId(null);
      setRefreshKey((key) => key + 1);
      messageApi.success("Anime updated");
    } catch (error) {
      messageApi.error(error.response?.data?.error ?? "Could not update anime");
    } finally {
      setSaving(false);
    }
  };

  const createAnime = async (values) => {
    setCreating(true);
    try {
      const animeData = Object.fromEntries(
        Object.entries(values).filter(
          ([, value]) => value !== undefined && value !== "",
        ),
      );
      await axios.post("http://localhost:3000/anime", animeData);
      createForm.resetFields();
      setCreateFormVisible(false);
      setPage(1);
      setRefreshKey((key) => key + 1);
      messageApi.success("Anime created");
    } catch (error) {
      messageApi.error(error.response?.data?.error ?? "Could not create anime");
    } finally {
      setCreating(false);
    }
  };

  const deleteAnime = async (item) => {
    try {
      await axios.delete(`http://localhost:3000/anime/${item._id}`);
      messageApi.success("Anime deleted");

      if (anime.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        setRefreshKey((key) => key + 1);
      }
    } catch (error) {
      messageApi.error(error.response?.data?.error ?? "Could not delete anime");
    }
  };

  const updateField = (field, value) => {
    setEditValues((currentValues) => ({ ...currentValues, [field]: value }));
  };

  return (
    <div className="container pt-5 pb-5">
      {messageContextHolder}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Anime</h2>
        <Tooltip title={createFormVisible ? "Close form" : "Create anime"}>
          <Button
            type="primary"
            aria-label={
              createFormVisible ? "Close create anime form" : "Create anime"
            }
            aria-expanded={createFormVisible}
            aria-controls="create-anime-form"
            icon={<FolderAddOutlined />}
            onClick={() => setCreateFormVisible((visible) => !visible)}
          />
        </Tooltip>
      </div>
      {createFormVisible && (
        <Card
          id="create-anime-form"
          title="Create anime"
          style={{ maxWidth: 700, marginBottom: 24 }}
        >
          <Form form={createForm} layout="vertical" onFinish={createAnime}>
            <Form.Item
              label="Title"
              name="titulo"
              rules={[{ required: true, message: "Enter an anime title" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item label="Genre" name="genero">
              <Input />
            </Form.Item>
            <Form.Item label="Release year" name="ano_lancamento">
              <InputNumber min={0} precision={0} style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item label="Studio" name="estudio">
              <Input />
            </Form.Item>
            <Form.Item label="Episodes" name="episodios">
              <InputNumber min={0} precision={0} style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item label="IMDb rating" name="classificacao_imdb">
              <InputNumber
                min={0}
                max={10}
                step={0.1}
                style={{ width: "100%" }}
              />
            </Form.Item>
            <Form.Item label="Original language" name="idioma_original">
              <Input />
            </Form.Item>
            <Form.Item label="Popularity" name="popularidade">
              <Input />
            </Form.Item>
            <Flex gap="small">
              <Button type="primary" htmlType="submit" loading={creating}>
                Create anime
              </Button>
              <Button onClick={() => setCreateFormVisible(false)}>
                Cancel
              </Button>
            </Flex>
          </Form>
        </Card>
      )}
      <Flex gap="medium" style={{ flexWrap: "wrap" }}>
        {anime.map((item) => (
          <Card
            key={item._id}
            title={<Link to={`/anime/${item._id}`}>{item.titulo}</Link>}
            style={{ width: 300 }}
            actions={[
              <Button
                key="edit"
                type="text"
                aria-label={`Edit ${item.titulo}`}
                icon={<EditOutlined style={{ color: "#45b7d1" }} />}
                onClick={() => startEditing(item)}
              />,
              <Popconfirm
                key="delete"
                title={`Delete ${item.titulo}?`}
                description="This action cannot be undone."
                okText="Delete"
                okButtonProps={{ danger: true }}
                onConfirm={() => deleteAnime(item)}
              >
                <Button
                  type="text"
                  danger
                  aria-label={`Delete ${item.titulo}`}
                  icon={<DeleteOutlined />}
                />
              </Popconfirm>,
            ]}
          >
            {editingAnimeId === item._id ? (
              <Flex vertical gap="small">
                <Input
                  aria-label="Title"
                  placeholder="Title"
                  value={editValues.titulo}
                  onChange={(event) =>
                    updateField("titulo", event.target.value)
                  }
                />
                <Input
                  aria-label="Genre"
                  placeholder="Genre"
                  value={editValues.genero}
                  onChange={(event) =>
                    updateField("genero", event.target.value)
                  }
                />
                <InputNumber
                  aria-label="Release year"
                  placeholder="Release year"
                  min={0}
                  precision={0}
                  style={{ width: "100%" }}
                  value={editValues.ano_lancamento}
                  onChange={(value) => updateField("ano_lancamento", value)}
                />
                <Input
                  aria-label="Studio"
                  placeholder="Studio"
                  value={editValues.estudio}
                  onChange={(event) =>
                    updateField("estudio", event.target.value)
                  }
                />
                <InputNumber
                  aria-label="Episodes"
                  placeholder="Episodes"
                  min={0}
                  precision={0}
                  style={{ width: "100%" }}
                  value={editValues.episodios}
                  onChange={(value) => updateField("episodios", value)}
                />
                <InputNumber
                  aria-label="IMDb rating"
                  placeholder="IMDb rating"
                  min={0}
                  max={10}
                  step={0.1}
                  style={{ width: "100%" }}
                  value={editValues.classificacao_imdb}
                  onChange={(value) => updateField("classificacao_imdb", value)}
                />
                <Input
                  aria-label="Original language"
                  placeholder="Original language"
                  value={editValues.idioma_original}
                  onChange={(event) =>
                    updateField("idioma_original", event.target.value)
                  }
                />
                <Input
                  aria-label="Popularity"
                  placeholder="Popularity"
                  value={editValues.popularidade}
                  onChange={(event) =>
                    updateField("popularidade", event.target.value)
                  }
                />
                <Flex gap="small">
                  <Button type="primary" loading={saving} onClick={saveAnime}>
                    Save
                  </Button>
                  <Button onClick={() => setEditingAnimeId(null)}>
                    Cancel
                  </Button>
                </Flex>
              </Flex>
            ) : (
              <>
                <p>Genre: {item.genero}</p>
                <p>Release year: {item.ano_lancamento}</p>
                <p>Studio: {item.estudio}</p>
                <p>Episodes: {item.episodios}</p>
                <p>IMDb rating: {item.classificacao_imdb}</p>
                <p>Original language: {item.idioma_original}</p>
                <p>Popularity: {item.popularidade}</p>
              </>
            )}
          </Card>
        ))}
      </Flex>
      <Pagination
        style={{ padding: "16px 0" }}
        current={page}
        total={total}
        pageSize={pageSize}
        showTotal={(count, range) =>
          `${range[0]}-${range[1]} of ${count} items`
        }
        onChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
      />
    </div>
  );
};

export default Animes;
