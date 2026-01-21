import { useEffect, useState } from "react";
import { Table, Button, Image, Container } from "react-bootstrap";
import { AdminTable } from "../components/Table/AdminTable";
import { GetBooks } from "../queries/books/GetBooks";

export const Admin = () => {
  const [showUsers, setShowUsers] = useState(false);
  const [books, setBooks] = useState([])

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

    useEffect(() => {
      const fetchBooks = async () => {
      const books = await GetBooks();
      setBooks(books);
    };
    fetchBooks();
  }, []);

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
