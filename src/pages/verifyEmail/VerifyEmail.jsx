import { Button, Container, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { useCountdown } from "../../hooks/useCountdown";
import { useEffect, useState } from "react";
import { api } from "../../api/Axios";

export const VerifyEmail = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  
  const { minutes, seconds, expired } = useCountdown(15); 

  useEffect(() => {
    setEmail(location.state?.email || "");
  }, [])

  console.log(email)
  const onSubmit = (data) => {
    try {
      const res = api.post("/auth/verify-email", {
        email,
        code: data.code,
      })
      Swal.fire({
        icon: "success",
        title: "Correo verificado",
        text: "Tu correo ha sido verificado correctamente.",
      });
      navigate('/login');
      return res
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo verificar el correo. Inténtalo de nuevo.",
      })
    }
  }

  return (
    <Container>
      <h1>Verificación de correo electrónico</h1>
      <p>Por favor, revisa tu correo electrónico para verificar tu cuenta.</p>
      <p>
        El código expira en{" "}
        <strong>
          {minutes}:{seconds.toString().padStart(2, "0")}
        </strong>
        {expired && (
          <p style={{ color: "red" }}>El código expiró. Habla con el admin</p>
        )}
      </p>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3" controlId="verificationCode">
          <Form.Label>Código de verificación</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa el código de verificación"
            className="form-control-custom"
            {...register("code", {
              required: true,
              minLength: {
                value: 6,
                message:
                  "El código de verificación debe tener al menos 6 caracteres",
              },
            })}
          />
          {errors.verificationCode && (
            <p className="text-danger mt-2">
              El código de verificación es obligatorio
            </p>
          )}
          <Button variant="success" className="mt-3" type="submit" disabled={expired}>
            Verificar
          </Button>
        </Form.Group>
      </Form>
    </Container>
  );
};
