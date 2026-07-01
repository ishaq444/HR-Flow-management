import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const { employees, leaves } = useContext(AppContext);

  const totalEmployees = employees.length;
  const presentToday = employees.filter((e) => e.status === "Present").length;
  const onLeave = employees.filter((e) => e.status === "On Leave").length;
  const pendingLeaves = leaves.filter((l) => l.status === "Pending").length;

  const chartData = [
    { day: "Mon", present: 4 },
    { day: "Tue", present: 5 },
    { day: "Wed", present: 3 },
    { day: "Thu", present: 5 },
    { day: "Fri", present: 4 },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Total Employees</p>
          <p className="text-3xl font-bold mt-2">{totalEmployees}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Present Today</p>
          <p className="text-3xl font-bold mt-2 text-green-600">{presentToday}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">On Leave</p>
          <p className="text-3xl font-bold mt-2 text-yellow-600">{onLeave}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Pending Leave Requests</p>
          <p className="text-3xl font-bold mt-2 text-red-500">{pendingLeaves}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Weekly Attendance Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="present" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;