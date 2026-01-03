import React from "react";
import { Button, Table } from "react-bootstrap";

const books = [
  {
    id: 1,
    title: "Libro 1",
    description: "Descripción del libro 1",
    price: 100,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 2,
    title: "Libro 2",
    description: "Descripción del libro 2",
    price: 100,

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 3,
    title: "Libro 3",
    description: "Descripción del libro 3",
    price: 100,

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
  {
    id: 4,
    title: "Libro 4",
    description: "Descripción del libro 4",
    price: 100,

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s",
  },
];

export const Admin = () => {
  return (
    <section className="container my-5">
      <h1 className="fw-bold text-center">Panel de Administración</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Titulo</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.description}</td>
              <td>{book.price}</td>
              <td>
                <img
                  src={book.image}
                  alt={book.title}
                  width={50}
                  height={50}
                />
              </td>
              <td>
                <div className="d-flex flex-column flex-md-row gap-2">
                  <Button variant="warning" className="w-100 w-md-auto">
                    Editar
                  </Button>
                  <Button
                    onClick={() => console.log(book.id)}
                    variant="danger"
                    className="w-100 w-md-auto"
                  >
                    Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </section>
  );
};
