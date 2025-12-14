import React from 'react';

const Filters = ({ search, setSearch, genre, setGenre }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="w-full md:w-1/2">
        <label className="block text-sm font-medium text-gray-700 mb-1">Buscar por título</label>
        <input
          type="text"
          placeholder="Ej: Titanic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      
      <div className="w-full md:w-1/3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por género</label>
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Todos</option>
          <option value="Ciencia Ficción">Ciencia Ficción</option>
          <option value="Crimen">Crimen</option>
          <option value="Animación">Animación</option>
          <option value="Drama">Drama</option>
          <option value="Comedia">Comedia</option>
          <option value="Terror">Terror</option>
          <option value="Acción">Acción</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;