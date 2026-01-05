import { useState } from "react";
import { Table, Button, Image, Container } from "react-bootstrap";

export const Admin = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      nombre: "Libro A",
      precio: 19.99,
      stock: 12,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
    },
    {
      id: 2,
      nombre: "Libro B",
      precio: 9.5,
      stock: 5,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
    },
  ]);

  const handleEdit = (id) => {
    // Aquí puedes abrir un modal o navegar a la página de edición
    console.log("Editar", id);
  };

  const handleDelete = (id) => {
    console.log("Borrar", id);
    
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between">
      <h2>Administración</h2>
      <Button variant="success">+ Agregar Nuevo Libro</Button>
      </div>
<hr />
      <Table responsive hover bordered className="mt-3 align-middle">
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
            <tr key={b.id}>
              <td>{b.nombre}</td>
              <td>${b.precio.toFixed(2)}</td>
              <td>{b.stock}</td>
              <td>
                <Image
                  src={b.imagen}
                  rounded
                  width={80}
                  height={80}
                  alt={b.nombre}
                />
              </td>
              <td>
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(b.id)}
                >
                  Editar
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(b.id)}
                >
                  Borrar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};
