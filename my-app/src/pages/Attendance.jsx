import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function Attendance() {
  const { employees, setEmployees } = useContext(AppContext);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const statusColor = {
    Present: "bg-green-100 text-green-700",
    Absent: "bg-red-100 text-red-700",
    "On Leave": "bg-yellow-100 text-yellow-700",
  };

  const handleStatusChange = (id, newStatus) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, status: newStatus } : emp
      )
    );
  };

  const presentCount = employees.filter((e) => e.status === "Present").length;
  const absentCount = employees.filter((e) => e.status === "Absent").length;
  const leaveCount = employees.filter((e) => e.status === "On Leave").length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Attendance</h1>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Present</p>
          <p className="text-3xl font-bold mt-2 text-green-600">{presentCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Absent</p>
          <p className="text-3xl font-bold mt-2 text-red-500">{absentCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">On Leave</p>
          <p className="text-3xl font-bold mt-2 text-yellow-600">{leaveCount}</p>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Department</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Mark Attendance</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-3 font-medium">{emp.name}</td>
                <td className="px-6 py-3 text-gray-600">{emp.department}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[emp.status]}`}
                  >
                    {emp.status}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <select
                    value={emp.status}
                    onChange={(e) => handleStatusChange(emp.id, e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Present</option>
                    <option>Absent</option>
                    <option>On Leave</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;