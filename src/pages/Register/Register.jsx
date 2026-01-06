import React, { useState, useEffect } from "react";
import { Container, Form, Button, Image } from "react-bootstrap";
import { Link } from "react-router";
import "../Login/login.css";
import { useForm } from "react-hook-form";

export const Register = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

    useEffect(() => {
      register("avatar", { required: "La imagen es obligatoria" });
    }, [register]);
  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setValue("avatar", file, { shouldValidate: true });

    // revocar preview anterior si existe
    if (preview) URL.revokeObjectURL(preview);

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  const onSubmit = (data) => {
    const formData = new FormData();

    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("password", data.password);

    if (data.avatar) {
      formData.append("avatar", data.avatar);
    }

    // Mostrar contenido de FormData (sólo para debug)
    for (const pair of formData.entries()) console.log(pair[0], pair[1]);

    // Ejemplo de envío:
    // fetch('/api/register', { method: 'POST', body: formData })
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="w-100 formWidth">
        <h1 className="text-center mb-4">Registro</h1>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Label>Nombre de usuario</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: juan123"
              className="form-control-custom"
              {...register("username", {
                required: "El nombre de usuario es obligatorio",
                minLength: { value: 3, message: "Mínimo 3 caracteres" },
              })}
            />
            {errors.username && (
              <p className="text-danger mt-2">{errors.username.message}</p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Ingresar Email"
              autoComplete="on"
              className="form-control-custom"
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

          <Form.Group className="mb-3" controlId="formAvatar">
            <Form.Label>Imagen de perfil</Form.Label>
            <Form.Control
              type="file"
              accept="image/png, image/jpeg, image/jpg"
              className="form-control-custom"
            
              onChange={onFileChange}
            />
            {preview && (
              <div className="mt-3 text-center avatar-preview">
                <Image
                  src={preview}
                  roundedCircle
                  width={120}
                  height={120}
                  alt="Preview"
                />
              </div>
            )}
            {errors.avatar && (
              <p className="text-danger mt-2">{errors.avatar.message}</p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Ingresar Contraseña"
              autoComplete="on"
              className="form-control-custom"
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
            Registrarse
          </Button>

          <div className="text-center">
            <Link to="/login" className="text-decoration-none">
              ¿Ya tienes cuenta? Inicia sesión
            </Link>
          </div>
        </Form>
      </div>
    </Container>
  );
};
