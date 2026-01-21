import { useEffect, useState } from "react";
import { Container, Form, Button, Image, Spinner } from "react-bootstrap";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { api } from "../../api/Axios";
import { GetBookById } from "../../queries/books/GetBookById";
import Swal from "sweetalert2";

export const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [bookLoading, setBookLoading] = useState(true);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [originalImages, setOriginalImages] = useState([]); // Imágenes originales del libro

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setBookLoading(true);
        const bookData = await GetBookById(id);
        // Cargar datos en el formulario
        setValue("title", bookData.title);
        setValue("author", bookData.author);
        setValue("price", bookData.price);
        setValue("description", bookData.description);
        setValue("genre", bookData.genre);
        setValue("publisher", bookData.publisher);
        setValue("stock", bookData.stock);

        // Guardar y mostrar imágenes existentes
        if (bookData.images) {
          const images = bookData.productImages || bookData.images;
          setOriginalImages(images); // Guardar imágenes originales
          const previews = images.map((img) =>
            `${import.meta.env.VITE_API_URL_PRODUCT_IMAGES}/${img}`
          );
          setImagePreviews(previews);
        }

        setBookLoading(false);
      } catch (error) {
        setBookLoading(false);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Error al cargar el libro",
        });
        navigate("/admin");
      }
    };

    if (id) {
      fetchBook();
    }
  }, [id, setValue, navigate]);

  useEffect(() => {
    register("productImages");
  }, [register]);

  useEffect(() => {
    return () => {
      imagePreviews.forEach((preview) => {
        if (preview && preview.startsWith("blob:")) {
          URL.revokeObjectURL(preview);
        }
      });
    };
  }, [imagePreviews]);

  const onImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    const existingPreviews = imagePreviews.filter((p) => !p.startsWith("blob:"));
    console.log(existingPreviews)
    // Limpiar previews de blob anteriores
    imagePreviews.forEach((preview) => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    });

    if (files.length > 0) {
      const newPreviews = files.map((file) => URL.createObjectURL(file));
      setImagePreviews([...existingPreviews, ...newPreviews]);
      setValue("productImages", files, { shouldValidate: true });
    } else {
      setImagePreviews(existingPreviews);
      setValue("productImages", [], { shouldValidate: true });
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("author", data.author);
      formData.append("price", data.price);
      formData.append("description", data.description);
      formData.append("genre", data.genre);
      formData.append("publisher", data.publisher);
      formData.append("stock", data.stock);

      // Enviar las imágenes originales que se mantienen
      if (originalImages.length > 0) {
        formData.append("existingImages", JSON.stringify(originalImages));
      }

      // Enviar nuevas imágenes
      if (data.productImages && data.productImages.length > 0) {
        Array.from(data.productImages).forEach((file) => {
          formData.append("productImages", file);
        });
      }

      await api.put(`/products/${id}`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Swal.fire({
        icon: "success",
        title: "Libro actualizado",
        text: "El libro se ha actualizado correctamente",
      });

      navigate("/admin");
    } catch (error) {
      const message = error.response?.data?.message || "Error inesperado al actualizar el libro";

      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (bookLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="py-5" style={{ maxWidth: "800px" }}>
      <h2 className="mb-4">Editar Libro</h2>

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3" controlId="formTitle">
          <Form.Label>Título</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: El Quijote"
            {...register("title", {
              required: "El título es obligatorio",
            })}
          />
          {errors.title && (
            <p className="text-danger mt-1 small">{errors.title.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formAuthor">
          <Form.Label>Autor</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Miguel de Cervantes"
            {...register("author", {
              required: "El autor es obligatorio",
            })}
          />
          {errors.author && (
            <p className="text-danger mt-1 small">{errors.author.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPrice">
          <Form.Label>Precio</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            placeholder="Ej: 29.99"
            {...register("price", {
              required: "El precio es obligatorio",
              min: { value: 0, message: "El precio debe ser mayor o igual a 0" },
            })}
          />
          {errors.price && (
            <p className="text-danger mt-1 small">{errors.price.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescription">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Descripción del libro"
            {...register("description", {
              required: "La descripción es obligatoria",
            })}
          />
          {errors.description && (
            <p className="text-danger mt-1 small">{errors.description.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formGenre">
          <Form.Label>Género</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Novela, Ciencia Ficción"
            {...register("genre", {
              required: "El género es obligatorio",
            })}
          />
          {errors.genre && (
            <p className="text-danger mt-1 small">{errors.genre.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPublisher">
          <Form.Label>Editorial</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Editorial Planeta"
            {...register("publisher", {
              required: "La editorial es obligatoria",
            })}
          />
          {errors.publisher && (
            <p className="text-danger mt-1 small">{errors.publisher.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formStock">
          <Form.Label>Stock</Form.Label>
          <Form.Control
            type="number"
            placeholder="Ej: 50"
            {...register("stock", {
              required: "El stock es obligatorio",
              min: { value: 0, message: "El stock debe ser mayor o igual a 0" },
            })}
          />
          {errors.stock && (
            <p className="text-danger mt-1 small">{errors.stock.message}</p>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formImages">
          <Form.Label>Imágenes del producto (agregar nuevas opcionales - Al clickear seleccionar archivos se borrara el resto)</Form.Label>
          <Form.Control
            type="file"
            accept="image/png, image/jpeg, image/jpg"
            multiple
            onChange={onImagesChange}
            onClick={() => setImagePreviews([])}
          />
          {errors.productImages && (
            <p className="text-danger mt-1 small">{errors.productImages.message}</p>
          )}
          {imagePreviews.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mt-3">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="position-relative" style={{ width: "100px" }}>
                  <Image
                    src={preview}
                    thumbnail
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    alt={`Preview ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          )}
        </Form.Group>

        <div className="d-flex gap-2 justify-content-end">
          <Button variant="secondary" onClick={() => navigate("/admin")}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar Cambios"}
          </Button>
        </div>
      </Form>
    </Container>
  );
};
