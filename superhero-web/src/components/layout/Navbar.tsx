import { Link, NavLink } from 'react-router-dom'

export function Navbar() {
  const link = 'text-sm font-medium text-gray-700 hover:text-gray-900'
  const active = 'text-blue-600'
  return (
    <nav className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-semibold">Superhero DB</Link>
        <div className="flex items-center gap-4">
          <NavLink to="/" end className={({ isActive }) => `${link} ${isActive ? active : ''}`}>
            Home
          </NavLink>
          <NavLink to="/hero/new" className={({ isActive }) => `${link} ${isActive ? active : ''}`}>
            Create
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
