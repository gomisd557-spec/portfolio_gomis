import React from "react";
import scout from "../assets/scout.jpg";

function Apropos() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${scout})` }}
    >
      
      <div className="min-h-screen w-full bg-black/70 flex items-center justify-center p-8">

        <div className="max-w-3xl text-white text-center">
          
          <h1 className="text-4xl font-bold mb-6">
            À propos de moi
          </h1>

          <p className="text-lg mb-4">
            Je suis un ingénieur en génie informatique diplômé d’un Master.
            Passionné par la technologie et le développement logiciel,
            je travaille principalement dans la création d’applications
            web modernes et performantes.
          </p>

          <p className="text-lg mb-4">
            Mes compétences incluent le développement avec des technologies
            comme JavaScript, React, HTML, CSS et la conception de solutions
            informatiques adaptées aux besoins des utilisateurs.
          </p>

          <p className="text-lg">
            Mon objectif est de concevoir des applications efficaces,
            intuitives et innovantes qui apportent une réelle valeur
            aux entreprises et aux utilisateurs.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Apropos;
