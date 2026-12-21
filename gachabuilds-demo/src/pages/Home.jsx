import { useState } from 'react'
import { Link } from 'react-router-dom'
import genshinCover from '../assets/portada-genshin.jpg'

const games = [
  {
    name: 'Genshin Impact',
    description: 'Builds, artefactos y tier lists',
    cover: genshinCover,
    features: ['RPG de acción', 'Mundo abierto', 'Estilo anime', 'Gacha'],
    available: true,
  },
]

export default function Home() {
  const [search, setSearch] = useState('')
  const filteredGames = games.filter((game) =>
    game.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
  )

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <section className="max-w-3xl mx-auto mb-12 rounded-2xl border border-slate-700 bg-slate-900/70 p-6 sm:p-8 shadow-lg shadow-black/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Elige un juego
          </h1>
          <p className="text-slate-400">
            Consulta y crea builds de tus personajes favoritos
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <label htmlFor="game-search" className="sr-only">
            Buscar juegos
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-4 flex items-center text-slate-400"
            >
              ⌕
            </span>
            <input
              id="game-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar juegos..."
              className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none transition"
            />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {filteredGames.map((game) =>
          game.available ? (
            <Link
              key={game.name}
              to="/genshin"
              className="group w-full max-w-sm rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 hover:border-sky-500/60 hover:shadow-lg hover:shadow-sky-500/10 transition duration-300"
            >
              <div className="aspect-[16/9] relative">
                <img
                  src={game.cover}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="text-xl font-semibold group-hover:text-sky-400 transition">
                  {game.name}
                </h2>
                <p className="text-sm text-slate-400 mt-1">{game.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {game.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium text-sky-300 bg-sky-400/10 border border-sky-400/20 px-2.5 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ) : (
            <div
              key={game.name}
              className="w-full max-w-sm rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 opacity-50"
            >
              <div className="aspect-[16/10] bg-slate-800 flex items-center justify-center">
                <span className="text-4xl grayscale">{game.icon}</span>
              </div>
              <div className="p-5">
                <h2 className="text-xl font-semibold text-slate-500">{game.name}</h2>
                <p className="text-sm text-slate-600 mt-1">{game.description}</p>
              </div>
            </div>
          ),
        )}

        {filteredGames.length === 0 && (
          <p className="col-span-full text-center text-slate-400">
            No se encontraron juegos.
          </p>
        )}
      </div>
    </main>
  )
}
