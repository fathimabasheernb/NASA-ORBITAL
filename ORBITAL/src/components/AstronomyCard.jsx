import { CalendarDays, ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function AstronomyCard({
  apod,
  onFavorite,
  saved,
}) {
  return (
    <article className="glass-card group overflow-hidden rounded-2xl transition hover:-translate-y-2 hover:border-purple-500/60">
      <div className="relative h-[200px] overflow-hidden">
        <img
          src={apod?.hdurl || apod?.url}
          alt={apod?.title || "Astronomy Picture of the Day"}
          className="cosmic-image h-full w-full object-cover"
        />

        <span className="absolute top-4 left-4 rounded-full bg-purple-600/80 px-4 py-1.5 text-xs font-semibold">
          Astronomy
        </span>

        <button
          onClick={onFavorite}
          className="absolute top-4 right-4 rounded-full bg-black/50 p-2"
          aria-label="Toggle astronomy favorite"
        >
          <Heart
            size={20}
            fill={saved ? "currentColor" : "none"}
            className={saved ? "text-red-400" : "text-white"}
          />
        </button>
      </div>

      <div className="p-5">
        <h3 className="font-bold">
          {apod?.title || "Astronomy Picture of the Day"}
        </h3>

        <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={15} />
          {apod?.date || "Recently"}
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
          {apod?.explanation || "Explore the universe with NASA."}
        </p>

        <Link
          to="/astronomy"
          className="mt-5 flex items-center gap-2 text-sm font-semibold text-purple-400"
        >
          Explore <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}