import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Orbit, Menu, X, Search } from "lucide-react";
import SearchBar from "./SearchBar";

const navItems = [
  { name: "Overview", path: "/" },
  { name: "Astronomy", path: "/astronomy" },
  { name: "Asteroids", path: "/asteroids" },
  { name: "Earth", path: "/earth" },
  { name: "Space Weather", path: "/space-weather" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="relative z-50 px-4 pt-3 sm:px-6 lg:px-8">
      <nav className="mx-auto flex min-h-[70px] max-w-[1500px] items-center justify-between gap-5 rounded-full border border-white/10 bg-[#071226]/90 px-5 shadow-xl shadow-black/20 backdrop-blur-xl lg:px-8">

        {/* LOGO */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <Orbit size={37} strokeWidth={1.7} />

          <span className="space-font text-xl font-bold tracking-wide sm:text-2xl">
            ORBITAL
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-6 text-sm font-semibold transition ${
                  isActive
                    ? "text-white after:absolute after:bottom-3 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-blue-500 after:shadow-[0_0_12px_#3b82f6]"
                    : "text-slate-300 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden items-center gap-5 md:flex">
          <div className="hidden lg:block">
            <SearchBar />
          </div>

          <div className="hidden h-9 w-px bg-slate-600 lg:block" />

          <a
            href="https://www.nasa.gov/"
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-2"
          >
            <img
              src="https://www.nasa.gov/wp-content/themes/nasa/assets/images/nasa-logo.svg"
              alt="NASA"
              className="h-10 w-10 object-contain"
            />

            <span className="text-[10px] font-bold leading-tight tracking-wider text-white">
              NASA
              <br />
              DATA
            </span>
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="rounded-xl border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="glass-card mx-auto mt-3 max-w-[1500px] rounded-2xl p-5 lg:hidden">
          <div className="mb-5">
            <SearchBar />
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMobileMenu(false)}
              className={({ isActive }) =>
                `block border-b border-white/5 py-4 text-sm font-semibold ${
                  isActive ? "text-blue-400" : "text-slate-300"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/gallery"
            onClick={() => setMobileMenu(false)}
            className="block py-4 text-sm text-slate-300"
          >
            Gallery
          </Link>

          <Link
            to="/favorites"
            onClick={() => setMobileMenu(false)}
            className="block py-3 text-sm text-purple-400"
          >
            Favorites
          </Link>
        </div>
      )}
    </header>
  );
}