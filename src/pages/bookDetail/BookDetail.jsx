import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { GetBookById } from "../../queries/books/GetBookById";
import "./BookDetail.css";

export const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const bookData = await GetBookById(id);
        setBook(bookData);
        setError(null);
      } catch (err) {
        setError("Error al cargar el libro");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBook();
    }
  }, [id]);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (error || !book) {
    return (
      <Container className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <p className="text-muted mb-3">{error || "Libro no encontrado"}</p>
        <Button variant="outline-primary" onClick={() => navigate("/")}>
          Volver al inicio
        </Button>
      </Container>
    );
  }

  return (
    <Container className="book-detail-container py-5">
      <Button
        variant="link"
        className="mb-4 p-0 text-decoration-none"
        onClick={() => navigate("/")}
      >
        ← Volver
      </Button>

      <Row className="g-4">
        {/* Imágenes */}
        <Col md={5}>
          <Card className="book-detail__image-card border-0 shadow-sm">
            {(book.productImages || book.images) && (book.productImages || book.images).length > 0 ? (
              <div className="book-detail__image-wrapper">
                <Card.Img
                  variant="top"
                  src={`${import.meta.env.VITE_API_URL_PRODUCT_IMAGES}/${(book.productImages || book.images)[0]}`}
                  alt={book.title}
                  className="book-detail__main-image"
                />
                {(book.productImages || book.images).length > 1 && (
                  <div className="book-detail__thumbnail-wrapper mt-3">
                    {(book.productImages || book.images).slice(1).map((image, index) => (
                      <img
                        key={index}
                        src={`${import.meta.env.VITE_API_URL_PRODUCT_IMAGES}/${image}`}
                        alt={`${book.title} ${index + 2}`}
                        className="book-detail__thumbnail me-2"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Card.Body className="d-flex align-items-center justify-content-center" style={{ minHeight: "400px" }}>
                <p className="text-muted">Sin imagen disponible</p>
              </Card.Body>
            )}
          </Card>
        </Col>

        {/* Información */}
        <Col md={7}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
              <h1 className="book-detail__title mb-3">{book.title}</h1>

              <div className="book-detail__info mb-4">
                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Autor</small>
                  <p className="mb-0 fs-5">{book.author}</p>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Precio</small>
                  <p className="mb-0 fs-4 fw-bold text-primary">
                    ${book.price?.toLocaleString("es-ES") || "N/A"}
                  </p>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Género</small>
                  <p className="mb-0">{book.genre || "N/A"}</p>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Editorial</small>
                  <p className="mb-0">{book.publisher || "N/A"}</p>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Stock disponible</small>
                  <p className={`mb-0 ${book.stock > 0 ? "text-success" : book.stock === 0 ? "text-danger" : ""}`}>
                    {book.stock !== undefined ? book.stock : "N/A"}
                  </p>
                </div>
              </div>

              <div className="book-detail__description">
                <small className="text-muted d-block mb-2">Descripción</small>
                <p className="mb-0 text-muted" style={{ lineHeight: "1.6" }}>
                  {book.description || "Sin descripción disponible"}
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
