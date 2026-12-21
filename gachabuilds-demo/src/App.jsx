import { Routes, Route } from 'react-router-dom'
import Genshin from './pages/Genshin'
import GenshinBuild from './pages/GenshinBuild'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/genshin" element={<Genshin />} />
        <Route path="/genshin/builds/anastasia" element={<GenshinBuild />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}
