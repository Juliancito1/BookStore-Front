import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import "./CardComponent.css";
export const CardComponent = () => {
  return (
    <Card className="card-component">
      <Card.Img
        variant="top"
        className="card-component__image"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcg3ZFcL6sAObKAc8xIpvKpk5T-pYqpIbb7w&s"
      />
      <Card.Body>
        <Card.Title>Nombre del Libro</Card.Title>
        <Card.Text className="text-truncate">
          Descripción del libro con text truncate
        </Card.Text>
        <Button variant="primary">Ver más información</Button>
      </Card.Body>
    </Card>
  );
};