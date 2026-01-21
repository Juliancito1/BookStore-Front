import { useEffect, useState } from "react";
import { Table, Button, Image, Container, Modal, Form } from "react-bootstrap";
import { AdminTable } from "../../components/Table/AdminTable";
import { GetBooks } from "../../queries/books/GetBooks";
import { useForm } from "react-hook-form";
import { api } from "../../api/Axios";
import Swal from "sweetalert2";

export const Admin = () => {
  const [showUsers, setShowUsers] = useState(false);
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [users, setUsers] = useState([
    {
      id: 1,
      nombre: "Usuario1",
      email: "G2rXm@example.com",
    },
    {
      id: 2,
      nombre: "Usuario2",
      email: "l9PnI@example.com",
    },
  ]);

  useEffect(() => {
    const fetchBooks = async () => {
      const books = await GetBooks();
      setBooks(books);
    };
    fetchBooks();
  }, []);

  useEffect(() => {
    register("productImages", { required: "Al menos una imagen es obligatoria" });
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

    // Limpiar previews anteriores
    imagePreviews.forEach((preview) => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    });

    if (files.length > 0) {
      const previews = files.map((file) => URL.createObjectURL(file));
      setImagePreviews(previews);
      setValue("productImages", files, { shouldValidate: true });
    } else {
      setImagePreviews([]);
      setValue("productImages", [], { shouldValidate: true });
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    reset();
    imagePreviews.forEach((preview) => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    });
    setImagePreviews([]);
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("author", data.author);
      formData.append("price", data.price);
      formData.append("description", data.description);
      formData.append("genre", data.genre);
      formData.append("publisher", data.publisher);
      formData.append("stock", data.stock);

      if (data.productImages && data.productImages.length > 0) {
        Array.from(data.productImages).forEach((file) => {
          formData.append("productImages", file);
        });
      }

      await api.post("/products", formData, {
        withCredentials: true,
      });

      Swal.fire({
        icon: "success",
        title: "Libro creado",
        text: "El libro se ha creado correctamente",
      });

      // Actualizar la lista de libros
      const updatedBooks = await GetBooks();
      setBooks(updatedBooks);

      handleCloseModal();
    } catch (error) {
      const message = error.response?.data?.message || "Error inesperado al crear el libro";

      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
      });
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between">
        <h2>Administración</h2>
        <Button variant="success" onClick={() => setShowModal(true)}>
          + Agregar Nuevo Libro
        </Button>
      </div>
      <Button onClick={() => setShowUsers(false)} className="btn-info">
        Ver Libros
      </Button>
      <Button onClick={() => setShowUsers(true)} className="mx-lg-2 btn-dark">
        Ver Usuarios
      </Button>
      <hr />
      <AdminTable books={books} setBooks={setBooks} users={users} usersView={showUsers} />

      {/* Modal para crear libro */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Crear Nuevo Libro</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Modal.Body>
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
              <Form.Label>Imágenes del producto</Form.Label>
              <Form.Control
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                multiple
                onChange={onImagesChange}
              />
              {errors.productImages && (
                <p className="text-danger mt-1 small">{errors.productImages.message}</p>
              )}
              {imagePreviews.length > 0 && (
                <div className="d-flex flex-wrap gap-2 mt-3">
                  {imagePreviews.map((preview, index) => (
                    <Image
                      key={index}
                      src={preview}
                      thumbnail
                      style={{ width: "100px", height: "100px", objectFit: "cover" }}
                      alt={`Preview ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              Crear Libro
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};
