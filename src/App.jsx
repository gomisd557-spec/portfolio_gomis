import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Accueil from "./pages/Accueil";
import Apropos from "./pages/Apropos";
import Projets from "./pages/Projets";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar en haut */}
      <Navbar />

      {/* Pages */}
      <Routes>

        <Route path="/" element={<Accueil />} />

        <Route path="/apropos" element={<Apropos />} />

        <Route path="/projets" element={<Projets />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

