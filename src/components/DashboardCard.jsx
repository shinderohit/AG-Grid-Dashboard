function DashboardCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h3 className="text-gray-500 text-sm">{title}</h3>

      <h2 className="text-3xl font-bold mt-2 text-gray-800">{value}</h2>
    </div>
  );
}

export default DashboardCard;
