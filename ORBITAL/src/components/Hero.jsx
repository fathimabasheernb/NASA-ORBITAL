import {
  Rocket,
  ArrowRight,
  Satellite,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

const fallbackImage =
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600";

export default function Hero({ image, apod }) {
  return (
    <section className="relative mx-auto mt-6 min-h-[440px] max-w-[1500px] overflow-hidden px-6 py-12 lg:px-12">
      <div className="absolute inset-0">
        <img
          src={apod?.hdurl || apod?.url || fallbackImage}
          alt="Deep space"
          className="h-full w-full object-cover opacity-65"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18] via-[#050b18]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-[370px] flex-col justify-center">
        <div className="max-w-[700px]">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold tracking-[3px] text-purple-400">
            <Sparkles size={17} />
            NASA OPEN UNIVERSE
          </div>

          <h1 className="space-font text-4xl leading-tight font-bold sm:text-5xl lg:text-[62px]">
            Explore the universe,
            <br />
            one{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              discovery
            </span>{" "}
            at a time.
          </h1>

          <p className="mt-5 max-w-[560px] text-base leading-7 text-slate-300 lg:text-xl">
            Live imagery, near-Earth objects and cosmic events —
            powered by NASA Open APIs.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/gallery"
              className="glow-button flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 text-sm font-semibold"
            >
              <Rocket size={18} />
              Explore discoveries
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/asteroids"
              className="flex items-center gap-3 rounded-full border border-slate-500 px-7 py-3.5 text-sm font-semibold transition hover:border-blue-400 hover:bg-blue-500/10"
            >
              <Satellite size={18} />
              View space data
            </Link>
          </div>
        </div>

        <div className="glass-card floating absolute right-0 bottom-5 hidden w-[280px] items-center gap-4 rounded-2xl p-4 xl:flex">
          <img
            src={apod?.url || fallbackImage}
            alt="Astronomy picture"
            className="h-16 w-20 rounded-xl object-cover"
          />

          <div className="min-w-0">
            <p className="text-xs font-semibold text-purple-300">
              ASTRONOMY PICTURE OF THE DAY
            </p>

            <p className="mt-2 line-clamp-1 text-sm font-bold">
              {apod?.title || "Discover the Cosmos"}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {apod?.date || "NASA Discovery"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}