import React from "react";
import styled from "styled-components";
import Main from "./components/Main/Main";
import cardsData from "./data";

const AppWrapper = styled.div`
  min-height: 100vh;
  background: #f1f5f9;
  padding: 30px;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 30px;
`;

function App() {
  return (
    <AppWrapper>
      <Title>Лабораторна робота №15</Title>
      <Main cards={cardsData} />
    </AppWrapper>
  );
}

export default App;