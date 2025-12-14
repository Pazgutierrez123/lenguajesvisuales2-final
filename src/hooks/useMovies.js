import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3001/movies';

export const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Leer (Read)
  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error al cargar películas');
      const data = await response.json();
      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Eliminar (Delete)
  const deleteMovie = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta película?')) return;
    
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setMovies(movies.filter(movie => movie.id !== id));
    } catch (err) {
      alert('Error al eliminar');
    }
  };

  // Crear (Create)
  const addMovie = async (movie) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movie),
    });
    return response.json();
  };

  // Actualizar (Update)
  const updateMovie = async (id, movie) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movie),
    });
    return response.json();
  };

  // Obtener una sola (Read One)
  const getMovieById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Pelicula no encontrada');
    return response.json();
  };

  return { movies, loading, error, deleteMovie, addMovie, updateMovie, getMovieById, refresh: fetchMovies };
};