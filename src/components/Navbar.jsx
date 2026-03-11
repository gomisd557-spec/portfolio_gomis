import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="bg-blue-600 p-4">
      <nav className="container mx-auto flex justify-center space-x-8">
        <Link to="/" className="text-white hover:text-yellow-300 font-semibold">Accueil</Link>
        <Link to="/apropos" className="text-white hover:text-yellow-300 font-semibold">À propos</Link>
        <Link to="/projets" className="text-white hover:text-yellow-300 font-semibold">Projets</Link>
        <Link to="/contact" className="text-white hover:text-yellow-300 font-semibold">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
