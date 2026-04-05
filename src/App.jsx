import Card from './components/card/Card.jsx'

function App() {
  return (
    <div className="app-container">
      <Card name="Balamurugan" email="bala@example.com" btnName="btn1" />
      <Card name="Arun Kumar" email="arun@example.com" btnName="btn2" />
      <Card name="Priya Sharma" email="priya@example.com" btnName="btn3" />
    </div>
  );
}

export default App;