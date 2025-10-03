export default function SearchBar({ query, setQuery }) {
  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search by name or email..."
      className="w-full md:w-80 border rounded px-3 py-2"
    />
  );
}
