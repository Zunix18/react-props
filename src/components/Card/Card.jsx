import React from "react";
import styled from "styled-components";

const CardWrapper = styled.div`
  width: 300px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  padding: 20px;
  text-align: center;
  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Image = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-bottom: 15px;
`;

const Name = styled.h2`
  font-size: 22px;
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 14px;
  color: #555;
`;

const Button = styled.button`
  margin-top: 15px;
  padding: 10px 20px;
  border: none;
  background: #3b82f6;
  color: white;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background: #2563eb;
  }
`;

function Card({ card }) {
  return (
    <CardWrapper>
      <Image src={card.image} alt={card.name} />
      <Name>{card.name}</Name>
      <Description>{card.description}</Description>
      <Button>{card.buttonText}</Button>
    </CardWrapper>
  );
}

export default Card;