import React from "react";
import { Button, Image, Table } from "react-bootstrap";
import { useNavigate } from "react-router";
import { DeleteBook } from "../../queries/books/DeleteBook";
import Swal from "sweetalert2";
import { GetBooks } from "../../queries/books/GetBooks";

export const AdminTable = ({ books, setBooks, users, usersView }) => {
  const navigate = useNavigate();

  const handleDelete = async (bookId) => {
    const result = await Swal.fire({
      title: "¿Estás seguro que quieres borrar este libro?",
      text: "Este cambio es irreversible",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await DeleteBook(bookId);

      Swal.fire({
        title: "Libro borrado",
        icon: "success",
      });
      
      const res = await GetBooks();
      setBooks(res)
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "No se pudo borrar el libro",
        icon: "error",
      });
    }
  };

  const handleEdit = (bookId) => {
    navigate(`/admin/book/${bookId}/edit`);
  };
  return (
    <Table responsive hover bordered className="mt-3 align-middle">
      {!usersView ? (
        <>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Imagen</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>${b.price.toFixed(2)}</td>
                <td>{b.stock}</td>
                <td>
                  {b?.images && b.images.map((image) => (
                    <Image
                      src={import.meta.env.VITE_API_URL_PRODUCT_IMAGES + '/' + `${image}`}
                      rounded
                      className="mx-2"
                      width={80}
                      height={80}
                      alt={b.title}
                    />

                  ))}
                </td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEdit(b._id || b.id)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(b._id)}
                  >
                    Borrar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </>
      ) : (
        <>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(u.id)}
                  >
                    Borrar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </>
      )}
    </Table>
  );
};
