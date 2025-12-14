import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Eye } from 'lucide-react';

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 line-clamp-1">{movie.title}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {movie.year}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-3 italic">{movie.genre}</p>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">{movie.synopsis}</p>
      </div>
      
      <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-between items-center">
        <Link to={`/movie/${movie.id}`} className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium">
          <Eye size={16} /> Ver
        </Link>
        <div className="flex gap-3">
          <Link to={`/edit/${movie.id}`} className="text-amber-500 hover:text-amber-700 transition">
            <Edit size={18} />
          </Link>
          <button onClick={() => onDelete(movie.id)} className="text-red-500 hover:text-red-700 transition">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;