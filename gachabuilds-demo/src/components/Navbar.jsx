import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/gachabuilds-logo.png'

export default function Navbar() {
  const isGenshinPage = useLocation().pathname.startsWith('/genshin')

  return (
    <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <img
              src={logo}
              alt="GachaBuilds"
              className="h-6 w-auto sm:h-10"
            />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-2 py-1.5 rounded-lg text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/register"
              className="px-3 sm:px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-medium transition"
            >
              Registrarse
            </Link>
          </div>
        </div>
        {isGenshinPage && (
          <div className="h-10 border-t border-slate-800 flex items-center gap-6 text-sm">
            <Link
              to="/genshin"
              aria-current="page"
              className="text-sky-300 font-medium"
            >
              Builds
            </Link>
            <span aria-disabled="true" className="text-slate-500">
              Tier list <span className="text-xs">· Próximamente</span>
            </span>
          </div>
        )}
      </div>
    </nav>
  )
}
