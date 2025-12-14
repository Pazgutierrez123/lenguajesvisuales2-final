import { Routes, Route, Link } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieForm from './components/MovieForm';
import MovieDetail from './components/MovieDetail';
import Chart from './components/Chart';
import { Film } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:text-blue-100 transition">
            <Film size={24} />
            Buscador de Películas
          </Link>
          <div className="space-x-4">
            <Link to="/" className="hover:text-blue-200">Inicio</Link>
            <Link to="/stats" className="hover:text-blue-200">Estadísticas</Link>
            <Link to="/create" className="bg-white text-blue-700 px-4 py-2 rounded-md font-semibold hover:bg-blue-50 transition">
              + Nueva Película
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-grow">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/create" element={<MovieForm />} />
          <Route path="/edit/:id" element={<MovieForm />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/stats" element={<Chart />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-6 text-center">
        <p>© {new Date().getFullYear()} Movie Searcher - Proyecto React</p>
      </footer>
    </div>
  );
}

export default App;