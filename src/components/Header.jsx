function Header({ onExport }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Frontend Dashboard with AG Grid
        </h1>
        <p className="text-gray-500 text-sm">
          ReactJS client-side rendering assignment
        </p>
      </div>

      <button
        type="button"
        onClick={onExport}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Export Report
      </button>
    </div>
  );
}

export default Header;
