import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password) {
      setMessage('Rellena todos los campos')
      return
    }
    if (form.password !== form.confirm) {
      setMessage('Las contraseñas no coinciden')
      return
    }
    if (form.password.length < 6) {
      setMessage('La contraseña debe tener al menos 6 caracteres')
      return
    }
    // Solo frontend: simulamos éxito
    setMessage('✓ Cuenta creada (demo — sin base de datos)')
    setForm({ username: '', email: '', password: '', confirm: '' })
  }

  return (
    <main className="max-w-md mx-auto px-4 py-12">
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-center mb-2">Crear cuenta</h1>
        <p className="text-slate-400 text-center text-sm mb-8">
          Regístrate para guardar y crear builds
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Usuario</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="usuario"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="usuario@email.com"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Confirmar contraseña</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-800 border border-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition"
              placeholder="••••••••"
            />
          </div>

          {message && (
            <p className={`text-sm text-center ${message.startsWith('✓') ? 'text-emerald-400' : 'text-red-400'}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition"
          >
            Registrarse
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-sky-400 hover:underline">
            Iniciar sesión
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
