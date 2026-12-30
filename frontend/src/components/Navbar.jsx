
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white border-b border-green-100">

      <Link to="/" className="text-2xl font-bold text-green-800">
        🌱 WasteWise
      </Link>

      <div className="hidden md:flex gap-8 text-sm font-medium">

        <a href="/#features" className="hover:text-green-600">
          Features
        </a>

        <a href="/#how" className="hover:text-green-600">
          How It Works
        </a>

        <Link to="/dashboard" className="hover:text-green-600">
          Dashboard
        </Link>
        <Link to="/inventory" className="hover:text-green-600">
  Inventory
</Link>

        <a href="/#about" className="hover:text-green-600">
          About
        </a>

      </div>

      <a
        href="/#about"
        className="bg-green-700 text-white px-5 py-2.5 rounded-full text-sm hover:bg-green-800"
      >
        Get Started →
      </a>

    </nav>
  )
}

export default Navbar
