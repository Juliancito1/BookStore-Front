import React, { useEffect, useState } from "react";
import { CardComponent } from "../components/Card/CardComponent";
import { Col, Row } from "react-bootstrap";
import { api } from "../api/Axios";
import { GetBooks } from "../queries/books/GetBooks";

export const Home = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const books = await GetBooks();
      setBooks(books);
    };
    fetchBooks();
  }, []);

  return (
    <section className="container-fluid px-3">
      <h1 className="text-center">Tienda Libro</h1>
      <p className="text-center">Bienvenido a la mejor tienda de libros</p>
      {books && books.length === 0 ? (
        <h2>No hay libros disponibles</h2>
      ) : (
        <div>
          <Row className="gx-3 mx-0">
            {books.map((book) => (
              <Col md={6} lg={3}>
                <CardComponent book={book} />
              </Col>
            ))}
          </Row>
        </div>
      )}
    </section>
  );
};
