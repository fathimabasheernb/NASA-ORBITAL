import { Search, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/gallery?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2"
    >
      <Search size={18} className="text-slate-400" />

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search NASA data..."
        className="w-36 bg-transparent px-3 text-sm text-white outline-none placeholder:text-slate-400"
      />

      <button type="submit">
        <ArrowRight size={17} />
      </button>
    </form>
  );
}