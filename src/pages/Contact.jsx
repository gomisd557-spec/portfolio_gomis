import React from "react";
import scout from "../assets/scout.jpg";

function Contact() {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${scout})` }}
    >
      
      <div className="min-h-screen bg-black/70 text-white flex items-center justify-center p-8">

        <div className="max-w-xl w-full">

          <h1 className="text-4xl font-bold text-center mb-8 text-white">
            Contact
          </h1>
<p className="text-center mb-6 text-lg">
  Vous pouvez me contacter à partir de ce mail : 
  <a href="mailto:tonemail@example.com" className="text-blue-400 underline ml-1">
    dionggomis1972@gmail.com
  </a>
</p>
          <form className="bg-white/10 p-6 rounded-xl backdrop-blur space-y-4">

            
            <input
              type="text"
              placeholder="Votre nom"
              className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-200"
            />

            
            <input
              type="email"
              placeholder="Votre email"
              className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-200"
            />

            
            <textarea
              placeholder="Votre message"
              rows="5"
              className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-200"
            ></textarea>

            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded font-semibold"
            >
              Envoyer
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default Contact;
