import React, { useState, useEffect, useContext } from "react";
import { Container, Form, Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router";
import "../Login/login.css";
import { useForm } from "react-hook-form";
import { api } from "../../api/Axios";
import { UserContext } from "../../context/UserContext";
import Swal from "sweetalert2";

export const EditProfile = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const { user, updateUser } = useContext(UserContext);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Cargar datos del usuario actual en el formulario
  useEffect(() => {
    if (user) {
      setValue("name", user.name);
      setValue("surname", user.surname);
      setValue("email", user.email);

      // Mostrar imagen actual como preview
      if (user.profilePic) {
        setPreview(import.meta.env.VITE_API_URL_IMAGES + "/" + user.profilePic);
      }
    }
  }, [user, setValue]);

  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  useEffect(() => {
    register("profilePic");
  }, [register]);

  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setValue("profilePic", file, { shouldValidate: true });

    // revocar preview anterior si es blob
    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("surname", data.surname);
      formData.append("email", data.email);
      console.log(user._id);

      if (data.profilePic) {
        formData.append("profilePic", data.profilePic);
      }

      const res = await api.put(`/users/${user._id}`, formData, {
        withCredentials: true,
      });
      console.log(res.data);

      // Actualizar el usuario en el contexto
      updateUser(res.data.user);

      Swal.fire({
        icon: "success",
        title: "Perfil actualizado",
        text: "Tu información se ha actualizado correctamente",
      });

      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Error inesperado";

      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return navigate("/login");
  }

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="w-100 formWidth">
        <h1 className="text-center mb-4">Editar Perfil</h1>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: juan"
              className="form-control-custom"
              {...register("name", {
                required: "El nombre es obligatorio",
                minLength: { value: 3, message: "Mínimo 3 caracteres" },
              })}
            />
            {errors.name && (
              <p className="text-danger mt-2">{errors.name.message}</p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="formSurname">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: martinez"
              className="form-control-custom"
              {...register("surname", {
                required: "El apellido es obligatorio",
                minLength: { value: 3, message: "Mínimo 3 caracteres" },
              })}
            />
            {errors.surname && (
              <p className="text-danger mt-2">{errors.surname.message}</p>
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
            <Form.Label>Imagen de perfil (opcional)</Form.Label>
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
            {errors.profilePic && (
              <p className="text-danger mt-2">{errors.profilePic.message}</p>
            )}
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="btn-primary-custom w-100 mb-3"
            disabled={loading}
          >
            {loading ? "Guardando..." : "Guardar Cambios"}
          </Button>

          <div className="text-center">
            <Button
              variant="secondary"
              onClick={() => navigate("/")}
              className="w-100"
            >
              Cancelar
            </Button>
          </div>
        </Form>
      </div>
    </Container>
  );
};
