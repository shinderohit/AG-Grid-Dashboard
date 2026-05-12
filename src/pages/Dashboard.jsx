import { useMemo, useState } from "react";

import DashboardCard from "../components/DashboardCard";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";
import employees from "../data/users";

function Dashboard() {
  const [searchText, setSearchText] = useState("");
  const [exportTrigger, setExportTrigger] = useState(0);

  const filteredemployees = useMemo(() => {
    return employees.filter((user) =>
      Object.values(user)
        .join(" ")
        .toLowerCase()
        .includes(searchText.toLowerCase()),
    );
  }, [searchText]);

  const totalemployees = employees.length;
  const activeemployees = employees.filter(
    (user) => user.isActive === true,
  ).length;
  const handleExportReport = () => setExportTrigger((count) => count + 1);
  const inactiveemployees = employees.filter(
    (user) => user.isActive === false,
  ).length;
  const pendingemployees = 0;

  return (
    <div className="p-6 space-y-6">
      <Header onExport={handleExportReport} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <DashboardCard title="Total employees" value={totalemployees} />
        <DashboardCard title="Active employees" value={activeemployees} />
        <DashboardCard title="Inactive employees" value={inactiveemployees} />
        <DashboardCard title="Pending employees" value={pendingemployees} />
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <SearchBar searchText={searchText} setSearchText={setSearchText} />
        <p className="text-sm text-gray-500 mt-3">
          Showing {filteredemployees.length} of {totalemployees} records.
        </p>
      </div>

      <UserTable rowData={filteredemployees} exportTrigger={exportTrigger} />
    </div>
  );
}

export default Dashboard;
