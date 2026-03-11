import React from "react";
import profil from "../assets/img_profil.jpg";
import "../index.css"; 

function Accueil() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-12">
        
        
        <img
          src={profil}
          alt="Profil"
          className="w-48 h-48 rounded-full border-4 border-white animate-slide-left"
        />
        
        
        <div className="max-w-lg text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4">Bonjour, je suis Diong Gomis</h1>
          <p className="text-xl">
            Je suis ingénieur en génie informatique, diplômé d'un Master. Développeur spécialisé en web et applications.
          </p>

          <p className="text-xl">
            Je maitrise des technologies comme React, Javascript, html
             et css, et
             Je transforme les idees en solutions digitales concretes.
          </p>

          <p className="text-xl">
            Explorez mon portfolio pour decouvrir mes projets et competences
          </p>

        </div>
      </div>
    </div>
  );
}

export default Accueil;
