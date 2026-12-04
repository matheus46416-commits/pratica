// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans">

      {/* O Header fica fora das rotas, logo ele aparece em TODAS as páginas */}
      <Header />

      <main className="flex-grow">
        {/* Aqui é onde a "mágica" de troca de telas acontece */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filme/:id" element={<MovieDetails />} />

        </Routes>
      </main>

      <footer className="text-center text-slate-500 py-6 border-t border-slate-900 mt-10">
        FIEC - Catálogo SPA Dinâmico
      </footer>
    </div>
  );
}

export default App;