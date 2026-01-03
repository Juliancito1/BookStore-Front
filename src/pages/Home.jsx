import React from "react";
import { CardComponent } from "../components/Card/CardComponent";
import { Col, Row } from "react-bootstrap";

const books = [
  {
    id: 1,
    title: "Libro 1",
    description: "Descripción del libro 1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 2,
    title: "Libro 2",
    description: "Descripción del libro 2",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 3,
    title: "Libro 3",
    description: "Descripción del libro 3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 4,
    title: "Libro 4",
    description: "Descripción del libro 4",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
];

export const Home = () => {
  return (
    <section className="container-fluid px-3">
      <h1 className="text-center">Tienda Libro</h1>
      <p className="text-center">Bienvenido a la mejor tienda de libros</p>
      <div>
        <Row className="gx-3 mx-0">
          {books.map((book) => (
            <Col md={6} lg={3}>
              <CardComponent book={book}/>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};
