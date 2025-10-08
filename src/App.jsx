import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Impact from './pages/Impact';
import Solution from './pages/Solution';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/solution" element={<Solution />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
