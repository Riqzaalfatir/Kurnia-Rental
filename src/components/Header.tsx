import { useLocation, Link } from "react-router-dom"
import { useState } from "react"
import { FaSearch, FaBars, FaTimes, FaUser } from "react-icons/fa"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  const isHome = pathname === "/"

  return (
    <header
      className={`
        px-4 py-3 w-full z-50
        ${isHome ? "absolute bg-transparent text-white" : "relative bg-black/80 text-white shadow"}
      `}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img src="/karya.png" alt="logo" className="w-18" />

        <ul className={`hidden md:flex gap-6 font-medium ${isHome ? "text-white" : "text-white"}`}>
          <li><Link to="/">Home</Link></li>
          <li><a href="#tentang">About</a></li>
          <li><Link to="/armada">Armada</Link></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full">
            <FaSearch />
          </button>

          <Link to="/admin" >
            <button className="hidden md:flex items-center gap-2 text-xs border px-3 py-2 rounded-lg">
              <FaUser /> Admin
            </button>
          </Link>

          <button
            className="md:hidden text-xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all ${isOpen ? "block" : "hidden"}`}>
        <ul className="flex flex-col gap-4 p-4 bg-black text-white">
          <li><Link to="/">Home</Link></li>
          <li><a href="#tentang">About</a></li>
          <li><Link to="/armada">Armada</Link></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </header>
  )
}

export default Header
