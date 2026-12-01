import { Globe, CalendarDays } from "lucide-react";

export default function EarthCard({ image }) {
  const date = image?.date || "Latest available imagery";

  const fallbackImage =
    "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=900";

  const imageUrl = image?.image || fallbackImage;

  return (
    <article className="glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10">

      {/* Earth Image */}
      <div className="relative h-[220px] overflow-hidden">

        <img
          src={imageUrl}
          alt="Earth satellite imagery"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
        />

        <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-green-600/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
          <Globe size={15} />
          Earth Observation
        </span>

      </div>

      {/* Card Details */}
      <div className="p-5">

        <h3 className="text-lg font-bold text-white">
          {image?.title || "Earth from Orbit"}
        </h3>

        <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={15} />
          {date}
        </p>

      </div>

    </article>
  );
}