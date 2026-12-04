import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg transition-transform hover:scale-105 flex flex-col border border-slate-800">
      <img
        src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://placehold.co/500x750/1e293b/334155'}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-100 mb-4 truncate">{movie.title}</h3>

        {/* Link Dinâmico: A URL monta baseada no ID do filme clicado */}
        <Link
          to={`/filme/${movie.id}`}
          className="mt-auto bg-amber-500 text-slate-900 text-center py-2 rounded-lg font-bold hover:bg-amber-400 transition"
        >
          Ver Detalhes
        </Link>
      </div>
    </div>
  );
}