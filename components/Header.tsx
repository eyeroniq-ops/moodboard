import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-5 px-4 md:px-8 text-center bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-800">
      <h1 className="text-3xl md:text-4xl font-extrabold">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-fuchsia-500">
          Moodboard IA para Redes Sociales
        </span>
      </h1>
      <p className="text-gray-400 mt-2 max-w-3xl mx-auto">
        Genera una estrategia visual completa. Sube referencias de tu marca, define tu audiencia y deja que la IA cree un moodboard a medida con ideas de contenido.
      </p>
    </header>
  );
};

export default Header;
