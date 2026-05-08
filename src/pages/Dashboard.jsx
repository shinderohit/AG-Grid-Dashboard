import { useMemo, useState } from "react";

import DashboardCard from "../components/DashboardCard";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";

import users from "../data/users";

function Dashboard() {
  const [searchText, setSearchText] = useState("");
  const [exportTrigger, setExportTrigger] = useState(0);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      Object.values(user)
        .join(" ")
        .toLowerCase()
        .includes(searchText.toLowerCase()),
    );
  }, [searchText]);

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const handleExportReport = () => setExportTrigger((count) => count + 1);
  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive",
  ).length;
  const pendingUsers = users.filter((user) => user.status === "Pending").length;

  return (
    <div className="p-6 space-y-6">
      <Header onExport={handleExportReport} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <DashboardCard title="Total Users" value={totalUsers} />
        <DashboardCard title="Active Users" value={activeUsers} />
        <DashboardCard title="Inactive Users" value={inactiveUsers} />
        <DashboardCard title="Pending Users" value={pendingUsers} />
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <SearchBar searchText={searchText} setSearchText={setSearchText} />
        <p className="text-sm text-gray-500 mt-3">
          Showing {filteredUsers.length} of {totalUsers} records.
        </p>
      </div>

      <UserTable rowData={filteredUsers} exportTrigger={exportTrigger} />
    </div>
  );
}

export default Dashboard;
