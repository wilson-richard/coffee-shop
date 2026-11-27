
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

import { FallingLeaves } from "falling-leaves/react";

function App() {
  return (
    <div className="app">

      
<FallingLeaves
  fullScreen
  count={50}
  speed={[1, 3]}
  wind={[-1, 1]}
  shapes={["maple", "ginkgo", "oak"]}
  opacity={0.9}
  zIndex={9999}
  respectReducedMotion={false}
/>


      <BrowserRouter>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>

    </div>
  );
}

export default App;
