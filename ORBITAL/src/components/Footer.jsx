import { Orbit } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-slate-800">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-6 px-8 py-10">
        <Link to="/" className="flex items-center gap-3">
          <Orbit size={40} className="text-purple-400" />

          <span className="space-font text-2xl font-bold">
            ORBITAL
          </span>
        </Link>

        <p className="text-xs font-bold tracking-[3px] text-slate-400">
          EXPLORATION · INNOVATION · DISCOVERY
        </p>

        <p className="text-xs text-slate-400">
          Powered by NASA Open APIs
        </p>
      </div>
    </footer>
  );
}