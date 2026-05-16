import React from "react";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";

const CardMeme = (prps) => {
  const navigate = useNavigate();
  return (
    <Card style={{ width: '18rem',  margin:"10px"}}>
      <Card.Img variant="top" src={prps.Img} />
      
      <Card.Body>
        <Card.Title>{prps.Title}</Card.Title>

        <Button onClick={item=>navigate(`/edit?url=${prps.Img}`)} variant="primary">
          EDIT
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CardMeme;