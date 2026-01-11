import React, { useContext } from "react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";

export const Menu = () => {
  const {user, logout} = useContext(UserContext);
  console.log(user)
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Link to={"/"} className="navbar-brand">
            React-Bootstrap
          </Link>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Link className="nav-link" to={"/"}>
                Inicio
              </Link>
              <Link className="nav-link">Sobre Nosotros</Link>
              {user ? (
                <>
                  <NavDropdown title={user.name} id="basic-nav-dropdown">
                    <Link className="dropdown-item" to={"/admin"} >Admin</Link>
                  <Link onClick={() => logout()} className="btn btn-primary dropdown-item">
                    Cerrar Sesion
                  </Link>
                  </NavDropdown>
                </>
              ) : (
                <Link className="btn btn-primary" to={"/login"}>
                  Iniciar Sesion
                </Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
