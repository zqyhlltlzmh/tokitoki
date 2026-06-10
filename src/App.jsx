import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Topan from './pages/Topan';
import ToPOS from './pages/ToPOS';
import JasaLayanan from './pages/JasaLayanan';
import TopanBlog from './pages/TopanBlog';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/topan" element={<Topan />} />
          <Route path="/topos" element={<ToPOS />} />
          <Route path="/jasa-layanan" element={<JasaLayanan />} />
          <Route path="/topan-blog" element={<TopanBlog />} />
          {/* Catch all redirecting to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </Router>
  );
}
