import React from 'react'
import './LargeCards.css'
import Card from 'react-bootstrap/Card';


function LargeCards(props) {

  
  return (
    <Card className="card-custom mb-4">
      <Card.Img variant="top" src={props.cardimage} className="card-img-top" />
      <Card.Body className="card-body">
        <Card.Title className="card-title">{props.title}</Card.Title>
        <Card.Text className="card-text">
          {props.description}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

export default LargeCards