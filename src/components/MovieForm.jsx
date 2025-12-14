import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';

const MovieForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addMovie, updateMovie, getMovieById } = useMovies();
  
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    year: '',
    synopsis: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      getMovieById(id).then(setFormData);
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validaciones simples
    if (!formData.title || !formData.genre || !formData.synopsis) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (formData.year < 1888 || formData.year > new Date().getFullYear() + 5) {
      setError('Introduce un año válido.');
      return;
    }

    const payload = { ...formData, year: Number(formData.year) };

    if (id) {
      await updateMovie(id, payload);
    } else {
      await addMovie(payload);
    }
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg mt-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{id ? 'Editar Película' : 'Nueva Película'}</h2>
      
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ej: Avatar"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Género</label>
            <select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Seleccionar...</option>
              <option value="Ciencia Ficción">Ciencia Ficción</option>
              <option value="Crimen">Crimen</option>
              <option value="Animación">Animación</option>
              <option value="Drama">Drama</option>
              <option value="Comedia">Comedia</option>
              <option value="Terror">Terror</option>
              <option value="Acción">Acción</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Año</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ej: 2023"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sinopsis</label>
          <textarea
            name="synopsis"
            value={formData.synopsis}
            onChange={handleChange}
            rows="4"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Breve descripción de la película..."
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-medium">
            Guardar
          </button>
          <button type="button" onClick={() => navigate('/')} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition font-medium">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default MovieForm;