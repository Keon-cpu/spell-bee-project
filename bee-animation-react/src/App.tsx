import BeeAnimation from './components/BeeAnimation';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Realistic Spelling Bee Animation</h1>
        <p>Modern React + Vite Implementation with Canvas Rendering</p>
      </header>
      
      <main className="App-main">
        <BeeAnimation />
      </main>
      
      <footer className="App-footer">
        <p>Built with React + TypeScript + Vite</p>
        <p>Features: Realistic Physics, Particle Systems, Interactive Elements</p>
      </footer>
    </div>
  );
}

export default App;
