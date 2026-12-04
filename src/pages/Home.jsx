// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard.jsx'; // Lembre-se de ajustar o caminho da importação

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // A LÓGICA DO FETCH VEM TODA PARA CÁ!
  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        setIsLoading(true);
        const API_KEY = "a37b2b28895b6c36dd6ac7b614405ffb";
        const BASE_URL = 'https://api.themoviedb.org/3';

        const response = await fetch(
          `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`
        );

        if (!response.ok) {
          throw new Error('Falha ao buscar os filmes');
        }

        const data = await response.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularMovies();
  }, []);

  return (
    <div className="container mx-auto px-5 py-8 w-full">
      {/* Renderização Condicional: Erro */}
      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 p-6 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-2">Ops! Algo deu errado.</h2>
          <p>{error}</p>
        </div>
      )}

      {/* Renderização Condicional: Loading */}
      {isLoading && !error && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-400 text-lg animate-pulse">Buscando sucessos de bilheteria...</p>
        </div>
      )}

      {/* A Lista de Filmes que ficava no App */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}