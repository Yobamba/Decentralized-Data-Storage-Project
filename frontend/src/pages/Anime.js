import { useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Button,
  Descriptions,
  Flex,
  Form,
  Input,
  InputNumber,
  message,
  Spin,
} from "antd";
import { Link, useParams } from "react-router-dom";

const Anime = () => {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [error, setError] = useState("");
  const [messageApi, messageContextHolder] = message.useMessage();
  const [reviewForm] = Form.useForm();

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

  const submitReview = async ({ userObjectId, nota, comentario, data }) => {
    setSubmittingReview(true);
    try {
      await axios.post(
        `http://localhost:3000/users/${userObjectId.trim()}/review/${anime.id}`,
        { nota, comentario, data },
      );
      messageApi.success("Review submitted");
      reviewForm.resetFields();
    } catch (requestError) {
      messageApi.error(
        requestError.response?.data?.error ?? "Could not submit review",
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <main className="container pt-5 pb-5">
      {messageContextHolder}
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

      <section className="mt-4" aria-labelledby="review-heading">
        <h3 id="review-heading">Submit a review</h3>
        <Form
          form={reviewForm}
          layout="vertical"
          initialValues={{ data: todayString }}
          onFinish={submitReview}
        >
          <Form.Item
            label="User ObjectId"
            name="userObjectId"
            rules={[
              { required: true, message: "Enter the reviewer's user ObjectId" },
              {
                pattern: /^[0-9a-fA-F]{24}$/,
                message: "Enter a valid 24-character MongoDB ObjectId",
              },
            ]}
          >
            <Input placeholder="MongoDB user ObjectId" />
          </Form.Item>
          <Form.Item
            label="Rating"
            name="nota"
            rules={[{ required: true, message: "Choose a rating from 1 to 5" }]}
          >
            <InputNumber min={1} max={5} precision={0} style={{ width: 120 }} />
          </Form.Item>
          <Form.Item label="Comment" name="comentario">
            <Input.TextArea rows={3} maxLength={1000} />
          </Form.Item>
          <Form.Item
            label="Review date"
            name="data"
            rules={[{ required: true, message: "Choose the review date" }]}
          >
            <Input type="date" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={submittingReview}>
            Submit review
          </Button>
        </Form>
      </section>
    </main>
  );
};

export default Anime;
