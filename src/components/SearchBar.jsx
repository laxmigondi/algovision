function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl">
      <div className="rounded-3xl border border-white/10 bg-white/10 p-2 shadow-xl backdrop-blur-xl">
        <input
          type="text"
          placeholder="Search algorithm... bubble, binary, sort, search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-2xl bg-slate-950/70 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-400"
        />
      </div>
    </div>
  );
}

export default SearchBar;