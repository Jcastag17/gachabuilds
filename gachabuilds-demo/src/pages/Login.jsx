import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('El inicio de sesión todavía no está conectado.')
  }

  return (
    <main className="max-w-md mx-auto px-4 py-12">
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-center mb-2">Iniciar sesión</h1>
        <p className="text-slate-400 text-center text-sm mb-8">
          Accede a tu cuenta para guardar y crear builds
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm text-slate-400 mb-1">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="usuario@email.com"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm text-slate-400 mb-1">
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="••••••••"
            />
          </div>

          {message && (
            <p role="status" className="text-sm text-center text-sky-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          ¿Aún no tienes cuenta?{' '}
          <Link to="/register" className="text-sky-400 hover:underline">
            Registrarse
          </Link>
        </p>
        <p className="text-center mt-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-sky-400 transition">
            ← Volver al inicio
          </Link>
        </p>
      </div>
    </main>
  )
}
