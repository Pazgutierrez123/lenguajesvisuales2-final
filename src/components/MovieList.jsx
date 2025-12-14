import React, { useState, useMemo } from 'react';
import { useMovies } from '../hooks/useMovies';
import MovieCard from './MovieCard';
import Filters from './Filters';
import { Loader2 } from 'lucide-react';

const MovieList = () => {
  const { movies, loading, error, deleteMovie } = useMovies();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');

  // Filtrado de datos
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesTitle = movie.title.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = genre ? movie.genre === genre : true;
      return matchesTitle && matchesGenre;
    });
  }, [movies, search, genre]);

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin text-blue-600" size={48} /></div>;
  if (error) return <div className="text-center text-red-500 mt-20">Error: {error}</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Catálogo</h2>
      
      <Filters 
        search={search} 
        setSearch={setSearch} 
        genre={genre} 
        setGenre={setGenre} 
      />

      {filteredMovies.length === 0 ? (
        <div className="text-center py-10 text-gray-500 bg-white rounded-lg">
          No se encontraron películas con esos criterios.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} onDelete={deleteMovie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;