import { Container, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import "./login.css";
import { useForm } from "react-hook-form";
import { api } from "../../api/Axios";
import Swal from "sweetalert2";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";


export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const {login, user} = useContext(UserContext)
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await api.post("/auth/login", data, {
        withCredentials: true,
      });
      console.log(res.data);
      Swal.fire({
        icon: "success",
        title: "Login correcto",
        text: "Bienvenido 👋",
      });
      login(res.data.data);
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Error inesperado";

      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
      });
    }
  };

  return (
    <>
    {user && navigate("/")}
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="w-100 formWidth">
          <h1 className="text-center mb-4">Login</h1>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                className="form-control-custom w-100"
                placeholder="Ingresar Email"
                autoComplete="on"
                {...register("email", {
                  required: "El email es obligatorio",
                  pattern: {
                    value:
                      /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                    message: "Formato de email incorrecto",
                  },
                })}
              />
              {errors.email && (
                <p className="text-danger mt-2">{errors.email.message}</p>
              )}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                className="form-control-custom w-100"
                placeholder="Ingresar Contraseña"
                autoComplete="on"
                {...register("password", {
                  required: "La contraseña es obligatoria",
                  minLength: {
                    value: 6,
                    message: "La contraseña debe tener al menos 6 caracteres",
                  },
                })}
              />
              {errors.password && (
                <p className="text-danger mt-2">{errors.password.message}</p>
              )}
            </Form.Group>
            <Button
              variant="primary"
              type="submit"
              className="btn-primary-custom w-100 mb-3"
            >
              Iniciar Sesión
            </Button>
            <div className="text-center">
              <Link to="/forgot-password" className="text-decoration-none">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <div className="text-center mt-3">
              <p className="">¿No tienes una cuenta?</p>
              <Link to="/register" className="text-decoration-none">
                Regístrate
              </Link>
            </div>
          </Form>
        </div>
      </Container>
    </>
  );
};
