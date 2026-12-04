// src/components/Header.jsx

export default function Header({ search, setSearch, favoritesCount }) {
  return (
    <header className="bg-gray-900 text-white p-5 shadow-lg border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-yellow-500 tracking-wider">
              🎬 FIEC Filmes
            </h1>
            <p className="text-gray-400 text-sm">Ponto de Controle I</p>
          </div>
          {/* Badge de Favoritos renderizado condicionalmente */}
          {favoritesCount > 0 && (
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
              ❤️ {favoritesCount}
            </span>
          )}
        </div>

        <div className="w-full md:w-1/3">
          <input
            type="text"
            placeholder="Pesquisar filme..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors"
          />
        </div>
      </div>
    </header>
  );
}