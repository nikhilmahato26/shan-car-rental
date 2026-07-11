import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import FloatingButtons from './components/FloatingButtons/FloatingButtons';

// Pages
import Home from './pages/Home';
import Booking from './pages/Booking';
import VehicleDetails from './pages/VehicleDetails';

// Scroll Restoration Utility
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-luxuryBg text-luxuryBlack">
        {/* Sticky luxury glassmorphic navbar */}
        <Navbar />

        {/* Page Content area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/vehicle/:id" element={<VehicleDetails />} />
          </Routes>
        </main>

        {/* Global floating actions */}
        <FloatingButtons />

        {/* Premium luxury footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
