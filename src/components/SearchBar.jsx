function SearchBar({ searchText, setSearchText }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <input
        type="text"
        placeholder="Search employees..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 outline-none"
      />
    </div>
  );
}

export default SearchBar;
