import Card from "./components/Card.jsx";
import { CARDS } from "./data.js";
function App() {
  return(
    <div className="app">
      <header>
        <h1>Gallary</h1>
      </header>
      <main className="cardContainer">
        {CARDS.map((card) => (
          <Card 
            key={card.id}
            name={card.name}
            age={card.age}
            gender={card.gender}
            hobby={card.hobby}
            imageSrc={card.image.src}
            imageAlt={card.image.alt}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
