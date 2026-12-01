import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Orbit,
  Menu,
  X,
  Heart,
} from "lucide-react";

import SearchBar from "./SearchBar";

const navItems = [
  { name: "Overview", path: "/" },
  { name: "Astronomy", path: "/astronomy" },
  { name: "Asteroids", path: "/asteroids" },
  { name: "Earth", path: "/earth" },
  { name: "Space Weather", path: "/space-weather" },
  { name: "Gallery", path: "/gallery" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-blue-400 ${
      isActive ? "text-white" : "text-slate-300"
    }`;

  return (
    <header className="relative z-50 px-4 pt-4 lg:px-8">
      <nav className="glass-card mx-auto flex max-w-[1500px] items-center justify-between rounded-full px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <Orbit size={42} className="text-white" />

          <span className="space-font text-2xl font-bold tracking-wider">
            ORBITAL
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={linkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <SearchBar />

          <Link
            to="/favorites"
            className="flex items-center gap-2 text-sm text-purple-300 transition hover:text-purple-200"
          >
            <Heart size={19} />
            Favorites
          </Link>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </nav>

      {mobileMenu && (
        <div className="glass-card mt-2 rounded-2xl p-5 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenu(false)}
              className="block border-b border-slate-700 py-3 text-slate-200"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/favorites"
            onClick={() => setMobileMenu(false)}
            className="block py-3 text-purple-400"
          >
            Favorites
          </Link>
        </div>
      )}
    </header>
  );
}