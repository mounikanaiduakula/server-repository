import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Customcard(props) {
  return (
    <Card style={{ width: '18rem' }}
    bg={"warning".toLowerCase()}
          key={"warning"}
          text={"warning".toLowerCase() === 'light' ? 'dark' : 'white'}
          className="mb-2">
      <Card.Img variant="top" src={props.item.image} />
      <Card.Body>
        <Card.Title>{props.item.title}</Card.Title>
        <Card.Text>
          {props.item.description}
        </Card.Text>
        <Button variant="primary">{props.item.category}</Button>
      </Card.Body>
    </Card>
  ); 
}

export default Customcard;