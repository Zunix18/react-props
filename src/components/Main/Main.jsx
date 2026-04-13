import React from "react";
import styled from "styled-components";
import Card from "../Card/Card";

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const Container = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
`;

function Main({ cards }) {
  return (
    <Wrapper>
      <Container>
        {cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </Container>
    </Wrapper>
  );
}

export default Main;