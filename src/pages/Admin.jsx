import { useState } from "react";
import { Table, Button, Image, Container } from "react-bootstrap";
import { AdminTable } from "../components/Table/AdminTable";

export const Admin = () => {
  const [showUsers, setShowUsers] = useState(false);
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
    }])

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between">
        <h2>Administración</h2>
        <Button variant="success">+ Agregar Nuevo Libro</Button>
      </div>
      <Button onClick={() => setShowUsers(false)} className="btn-info">
        Ver Libros
      </Button>
      <Button onClick={() => setShowUsers(true)} className="mx-lg-2 btn-dark">
        Ver Usuarios
      </Button>
      <hr />
      <AdminTable books={books} users={users} usersView={showUsers} />
    </Container>
  );
};
