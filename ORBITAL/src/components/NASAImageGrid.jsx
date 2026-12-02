import { useState } from "react";
import { Telescope } from "lucide-react";

export default function NASAImageGrid({ images = [] }) {
  const [selected, setSelected] = useState(null);

  if (!images.length) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center text-slate-400">
        NASA images will appear here after you run the image downloader.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelected(item)}
            className="glass-card group cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-2"
          >
            <div className="relative h-60 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

              <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold text-white">
                <Telescope size={15} />
                NASA COLLECTION
              </span>
            </div>

            <div className="p-5">
              <h3 className="line-clamp-2 font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {item.credit || "NASA"}
              </p>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[65vh] w-full object-contain"
            />

            <div className="p-6">
              <h2 className="text-xl font-bold text-white">
                {selected.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {selected.description}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-5 rounded-lg bg-purple-600 px-5 py-2 text-sm text-white hover:bg-purple-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}