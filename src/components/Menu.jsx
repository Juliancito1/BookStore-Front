import React, { useContext, useEffect } from "react";
import { Container, Nav, Navbar, NavDropdown, Image } from "react-bootstrap";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import "./menu.css";
import Swal from "sweetalert2";

export const Menu = () => {
  const { user, logout } = useContext(UserContext);

  const onLogout = () => {
    Swal.fire({
      title: "¿Estás seguro de cerrar sesión?",
      showCancelButton: true,
      icon: "warning",
      confirmButtonText: "Cerrar Sesión",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Sesión cerrada", "", "success");
        logout();
      }
    });
  };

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
              <Link className="nav-link mt-lg-1" to={"/"}>
                Inicio
              </Link>
              <Link className="nav-link mt-lg-1">Sobre Nosotros</Link>
              {user ? (
                <>
                  <NavDropdown
                    title={
                      <Image
                        src={
                          import.meta.env.VITE_API_URL_IMAGES +
                          "/" +
                          user.profilePic
                        }
                        roundedCircle
                        className="profilePic"
                      />
                    }
                    id="basic-nav-dropdown"
                  >
                    <Link className="dropdown-item" to={"/edit-profile"}>
                      Editar Perfil
                    </Link>
                    {user.role === import.meta.env.VITE_ADMIN_ROLE && (
                      <Link className="dropdown-item" to={"/admin"}>
                        Admin
                      </Link>
                    )}
                    <Link
                      onClick={() => onLogout()}
                      className="btn btn-primary dropdown-item"
                    >
                      Cerrar Sesion
                    </Link>
                  </NavDropdown>
                </>
              ) : (
                <Link className="btn btn-primary mt-lg-1" to={"/login"}>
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
