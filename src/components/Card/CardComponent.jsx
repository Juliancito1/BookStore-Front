import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import "./CardComponent.css";
export const CardComponent = ({book}) => {
  return (
    <Card className="card-component">
      <Card.Img
        variant="top"
        className="card-component__image"
        src={book.image}
      />
      <Card.Body>
        <Card.Title>{book.title}</Card.Title>
        <Card.Text className="text-truncate">
          {book.description}
        </Card.Text>
        <Button variant="primary">Ver más información</Button>
      </Card.Body>
    </Card>
  );
};