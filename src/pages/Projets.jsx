import React from "react";
import scout from "../assets/scout.jpg";

function Projets() {
  return (
    <div
      className="min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${scout})` }}
    >
      
      <div className="min-h-screen bg-black/70 text-white p-10">

        <h1 className="text-4xl font-bold text-center mb-10">
          Mes Projets
        </h1>

        <div className="flex flex-col md:flex-row justify-center gap-10">

          
          <div className="bg-white/10 p-6 rounded-xl max-w-sm backdrop-blur">
            <h2 className="text-2xl font-bold mb-3">
              Projet 1
            </h2>

            <p>
              -Titre: systeme de gestion des patrouille et des equipes <br />
            Description: creer une application qui permet de gerer 
            toutes les patrouilles, le nombre de patrouillards, ceux qui sont 
            assuré . Cette application permettra au CG de pouvoir suivre ce 
            qui se passe dans le groupe sans se fatiguer
            </p>
          </div>

          
          <div className="bg-white/10 p-6 rounded-xl max-w-sm backdrop-blur">
            <h2 className="text-2xl font-bold mb-3">
              Projet 2
            </h2>

            <p>
              Description: developpement d'une application 
            pour gerer les etudiants 
            leurs note, leurs mentions. Permet 
            la creation ,la modification, la suppression des etudiants
            avec un affichage dynamique des resultats et des statistiques
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Projets;
