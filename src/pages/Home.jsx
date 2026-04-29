import { useState } from "react";
import algorithms from "../data/algorithms";
import AlgorithmCard from "../components/AlgorithmCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAlgorithms = algorithms.filter((algorithm) => {
    const text = `${algorithm.name} ${algorithm.type} ${algorithm.description}`;
    return text.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#22d3ee33,transparent_30%),radial-gradient(circle_at_bottom_right,#6366f133,transparent_35%)]"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Learn Algorithms Visually
          </p>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Algo<span className="text-cyan-300">Vision</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Explore searching and sorting algorithms with animated steps,
            comparisons, swaps, and pointer movement.
          </p>
        </div>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {filteredAlgorithms.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAlgorithms.map((algorithm) => (
              <AlgorithmCard key={algorithm.id} algorithm={algorithm} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/10 p-10 text-center backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white">No algorithm found</h2>
            <p className="mt-2 text-slate-300">
              Try searching for sorting, searching, bubble, or binary.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;