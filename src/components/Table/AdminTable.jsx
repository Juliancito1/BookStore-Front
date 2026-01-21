import React from "react";
import { Button, Image, Table } from "react-bootstrap";
import { useNavigate } from "react-router";

export const AdminTable = ({ books, users, usersView }) => {
  const navigate = useNavigate();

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
                    onClick={() => handleDelete && handleDelete(b._id || b.id)}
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
