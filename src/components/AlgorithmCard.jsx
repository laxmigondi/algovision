import { Link } from "react-router-dom";

function AlgorithmCard({ algorithm }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl group-hover:bg-cyan-300/30"></div>

      <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold text-cyan-200">
        {algorithm.type}
      </span>

      <h2 className="mt-5 text-2xl font-bold text-white">{algorithm.name}</h2>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        {algorithm.description}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-black/20 p-3">
          <p className="text-slate-400">Worst Time</p>
          <p className="font-bold text-rose-300">{algorithm.time.worst}</p>
        </div>

        <div className="rounded-2xl bg-black/20 p-3">
          <p className="text-slate-400">Space</p>
          <p className="font-bold text-emerald-300">{algorithm.space}</p>
        </div>
      </div>

      <Link
        to={`/visualizer/${algorithm.id}`}
        className="mt-6 block w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 text-center font-bold text-slate-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30"
      >
        Visualize Algorithm
      </Link>
    </div>
  );
}

export default AlgorithmCard;