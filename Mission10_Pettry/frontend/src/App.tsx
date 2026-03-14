import './App.css';
import Header from './components/Header';
import BowlerTable from './components/BowlerTable';
import Footer from './components/Footer';

// Main app component - composes the Header, BowlerTable, and Footer
function App() {
  return (
    <div className="App">
      <Header />
      <BowlerTable />
      <Footer />
    </div>
  );
}

export default App;
