import { Orbit, LoaderCircle } from "lucide-react";

export default function Loading({ text = "Loading cosmic data..." }) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center gap-5 text-center">
      <div className="relative">
        <Orbit size={55} className="animate-spin text-purple-400" />
        <LoaderCircle
          size={25}
          className="absolute -right-3 -bottom-2 animate-spin text-blue-400"
        />
      </div>

      <p className="text-sm text-slate-400">{text}</p>
    </div>
  );
}