import React from "react";
import { CardComponent } from "../components/Card/CardComponent";
import { Col, Row } from "react-bootstrap";

export const Home = () => {
  return (
    <section className="container-fluid px-3">
      <h1 className="text-center">Tienda Libro</h1>
      <p className="text-center">Bienvenido a la mejor tienda de libros</p>
      <div>
        <Row className="gx-3 mx-0">
          <Col md={6} lg={3} className="d-flex justify-content-center">
            <CardComponent />
          </Col>
          <Col md={6} lg={3} className="d-flex justify-content-center">
            <CardComponent />
          </Col>
          <Col md={6} lg={3} className="d-flex justify-content-center">
            <CardComponent />
          </Col>
          <Col md={6} lg={3} className="d-flex justify-content-center">
            <CardComponent />
          </Col>
        </Row>
      </div>
    </section>
  );
};
