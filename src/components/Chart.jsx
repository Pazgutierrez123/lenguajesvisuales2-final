import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMovies } from '../hooks/useMovies';

const Chart = () => {
  const { movies } = useMovies();

  // Calcular datos para el gráfico (Cantidad por Género)
  const data = React.useMemo(() => {
    const counts = {};
    movies.forEach(movie => {
      counts[movie.genre] = (counts[movie.genre] || 0) + 1;
    });
    
    return Object.keys(counts).map(genre => ({
      name: genre,
      cantidad: counts[genre]
    }));
  }, [movies]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Estadísticas: Películas por Género</h2>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="cantidad" fill="#4F46E5" name="Cantidad de Películas" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;