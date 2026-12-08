import { useEffect, useState } from "react";
import axios from "axios";
import { Alert, Descriptions, Flex, Spin } from "antd";
import { Link, useParams } from "react-router-dom";

const Anime = () => {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const getAnime = async () => {
      setLoading(true);
      setError("");
      setAnime(null);

      try {
        const result = await axios.get(`http://localhost:3000/anime/${id}`, {
          signal: controller.signal,
        });
        setAnime(result.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError.response?.data?.error ?? "Could not load anime",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getAnime();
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
        <Link to="/animes">Back to anime</Link>
      </div>
    );
  }

  if (!anime) {
    return null;
  }

  return (
    <main className="container pt-5 pb-5">
      <p>
        <Link to="/animes">Back to anime</Link>
      </p>
      <h2>{anime.titulo ?? "Anime"}</h2>
      <Descriptions bordered column={{ xs: 1, sm: 2 }}>
        <Descriptions.Item label="Genre">
          {anime.genero ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Release year">
          {anime.ano_lancamento ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Studio">
          {anime.estudio ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Episodes">
          {anime.episodios ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="IMDb rating">
          {anime.classificacao_imdb ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Average user score">
          {anime.averageScore ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Original language">
          {anime.idioma_original ?? "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Popularity">
          {anime.popularidade ?? "-"}
        </Descriptions.Item>
      </Descriptions>
    </main>
  );
};

export default Anime;
