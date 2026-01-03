import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router";

export const Menu = () => {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Link to={'/'} className="navbar-brand">React-Bootstrap</Link>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Link className="nav-link" to={'/'}>Inicio</Link>
              <Link className="nav-link">Sobre Nosotros</Link>
              <Link className="btn btn-primary" to={'/login'}>Iniciar Sesion</Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
