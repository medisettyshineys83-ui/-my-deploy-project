import Card from "./Card";
import "./App.css";

function App() {
  return (
    <div>
      <h1>My Portfolio</h1>
      <div className="cards">
        <Card 
          title="Coding" 
          description="I love building web apps." 
          image="https://via.placeholder.com/150" 
        />
        <Card 
          title="Reading" 
          description="I enjoy books about technology." 
          image="https://via.placeholder.com/150" 
        />
        <Card 
          title="Music" 
          description="Listening to music helps me focus." 
          image="https://via.placeholder.com/150" 
        />
      </div>
    </div>
  );
}

export default App;
