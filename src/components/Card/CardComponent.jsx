import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router";
import "./CardComponent.css";
export const CardComponent = ({ book }) => {
  console.log(book.images[0])
  return (
    <Card className="card-component">
      {book?.images &&
        <Card.Img
          variant="top"
          className="card-component__image"
          src={import.meta.env.VITE_API_URL_PRODUCT_IMAGES + '/' + book.images[0]}
        />
      }

      <Card.Body>
        <Card.Title>{book.title}</Card.Title>
        <Card.Text className="text-truncate">
          {book.description}
        </Card.Text>
        <Button variant="primary" as={Link} to={`/book/${book.id || book._id}`}>
          Ver más información
        </Button>
      </Card.Body>
    </Card>
  );
};