
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import WhatsAppFloat from "./components/WhatsAppFloat";

import Home from "./pages/Home";
import Nosotros from "./pages/Nosotros";
import Servicios from "./pages/Servicios";
import Contacto from "./pages/Contacto";
import Blog from "./pages/Blog";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>

        {/* 🔵 Botón flotante de WhatsApp */}
        <WhatsAppFloat />
      </Layout>
    </BrowserRouter>
  );
}
