import { ExternalLink } from "lucide-react";

export default function GalleryCard({ item }) {
  return (
    <article className="glass-card group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-purple-400/60">
      <div className="h-[220px] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="cosmic-image h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5">
        <h3 className="line-clamp-2 font-bold">
          {item.title || "NASA Image"}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-slate-400">
          {item.description || "Explore NASA's image collection."}
        </p>

        <a
          href={item.image}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center gap-2 text-sm font-semibold text-purple-400"
        >
          View Image <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}