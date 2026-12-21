import anastasiaImage from '../assets/anastasia.png'
import genshinBackgroundImage from '../assets/genshin-space-background.png'
import { Link } from 'react-router-dom'

const builds = [
  {
    name: 'Anastasia',
    image: anastasiaImage,
    path: '/genshin/builds/anastasia',
  },
]

export default function Genshin() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.58), rgba(2, 6, 23, 0.72)), url(${genshinBackgroundImage})`,
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12">
        <section className="max-w-3xl mx-auto mb-12 rounded-2xl border border-slate-700 bg-slate-900/70 p-6 sm:p-8 text-center shadow-lg shadow-black/20">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-400 mb-3">
            Genshin Impact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Builds de personajes
          </h1>
          <p className="text-slate-400">
            Consulta las builds disponibles para tus personajes favoritos.
          </p>
        </section>

        <section aria-labelledby="builds-title">
          <div className="mb-6">
            <h2 id="builds-title" className="text-2xl font-bold">
              Builds para explorar
            </h2>
          </div>

          <div className="grid grid-cols-3 justify-items-center gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
            {builds.map((build) => (
              <Link
                key={build.name}
                to={build.path}
                aria-label={`Abrir build de ${build.name}`}
                className="group flex w-full max-w-[136px] flex-col overflow-hidden rounded-lg bg-slate-100 transition duration-200 hover:-translate-y-1"
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-b from-[#6d5e54] via-[#8c6e53] to-[#a47f53]">
                  <img
                    src={build.image}
                    alt={build.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-slate-100 px-1 py-1.5 text-center">
                  <h3 className="text-xs font-semibold text-slate-900">
                    {build.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
