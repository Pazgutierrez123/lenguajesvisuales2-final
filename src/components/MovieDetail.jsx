import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { ArrowLeft } from 'lucide-react';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMovieById } = useMovies();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieById(id)
      .then(data => setMovie(data))
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!movie) return <div className="text-center mt-10">Cargando...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mt-8">
      <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
      <div className="p-8">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 transition">
          <ArrowLeft size={16} className="mr-2" /> Volver al listado
        </Link>
        
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-4xl font-bold text-gray-900">{movie.title}</h1>
          <span className="px-4 py-1 bg-blue-100 text-blue-800 rounded-full font-bold text-sm">
            {movie.year}
          </span>
        </div>
        
        <div className="mb-6">
          <span className="text-gray-500 font-medium uppercase tracking-wider text-xs">Género</span>
          <p className="text-lg text-indigo-600 font-semibold">{movie.genre}</p>
        </div>
        
        <div className="prose max-w-none">
          <span className="text-gray-500 font-medium uppercase tracking-wider text-xs">Sinopsis</span>
          <p className="text-gray-700 leading-relaxed mt-1">{movie.synopsis}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;