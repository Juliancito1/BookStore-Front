import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router";

export const Menu = () => {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Link className="nav-link">Inicio</Link>
              <Link className="nav-link">Sobre Nosotros</Link>
              <Link className="btn btn-primary" to={'/login'}>Iniciar Sesion</Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
