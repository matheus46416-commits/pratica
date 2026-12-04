import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function MovieDetails() {
  // 1. Extração do parâmetro ID da URL (ex: /filme/550 -> id será "550")
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const apiKey = "a37b2b28895b6c36dd6ac7b614405ffb";
        // Endpoint exclusivo para 1 filme (note que passamos o ID na URL)
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=pt-BR`);

        if (!res.ok) throw new Error("Filme não encontrado");

        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]); // Array de dependência escutando o ID. Se a URL mudar, ele busca de novo.

  if (loading) return <div className="text-center mt-20 text-emerald-400 animate-pulse">Carregando detalhes...</div>;
  if (!movie) return <div className="text-center mt-20 text-red-500">Filme não localizado.</div>;

  const IMAGE_BASE = 'https://image.tmdb.org/t/p/w1280'; // Imagem em alta resolução para capa

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="text-amber-500 hover:text-amber-400 mb-8 inline-block font-semibold">
        &larr; Voltar para o Catálogo
      </Link>

      <div className="flex flex-col md:flex-row gap-8 bg-slate-900 p-8 rounded-2xl border border-slate-800">
        <img
          src={`${IMAGE_BASE}${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-xl shadow-2xl"
        />

        <div className="md:w-2/3">
          <h1 className="text-4xl font-bold mb-2 text-white">{movie.title}</h1>
          <p className="text-slate-400 italic mb-6">{movie.tagline}</p>

          <h2 className="text-2xl font-semibold mb-2 text-emerald-400">Sinopse</h2>
          <p className="text-slate-300 leading-relaxed mb-6">{movie.overview}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <span className="block text-slate-500 text-sm uppercase tracking-wider">Nota</span>
              <span className="font-bold text-amber-500 text-2xl">⭐ {movie.vote_average.toFixed(1)}</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <span className="block text-slate-500 text-sm uppercase tracking-wider">Lançamento</span>
              <span className="font-bold text-white text-xl">{movie.release_date}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}