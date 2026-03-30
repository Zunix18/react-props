import Main from "./components/Main/Main";
import cardsData from "./data";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Лабораторна робота №12 Props
      </h1>
      <Main cards={cardsData} />
    </div>
  );
}

export default App;