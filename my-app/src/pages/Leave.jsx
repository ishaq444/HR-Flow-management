import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function Leave() {
  const { leaves, setLeaves, employees } = useContext(AppContext);
  const [showForm, setShowForm] = useState(false);
  const [newLeave, setNewLeave] = useState({
    employee: "",
    type: "Casual Leave",
    date: "",
  });

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const handleStatusChange = (id, newStatus) => {
    setLeaves(
      leaves.map((lv) => (lv.id === id ? { ...lv, status: newStatus } : lv))
    );
  };

  const handleAddLeave = (e) => {
    e.preventDefault();
    if (!newLeave.employee || !newLeave.date) {
      alert("Please fill all fields");
      return;
    }
    const newId = leaves.length ? leaves[leaves.length - 1].id + 1 : 1;
    setLeaves([...leaves, { id: newId, ...newLeave, status: "Pending" }]);
    setNewLeave({ employee: "", type: "Casual Leave", date: "" });
    setShowForm(false);
  };

  const pendingCount = leaves.filter((l) => l.status === "Pending").length;
  const approvedCount = leaves.filter((l) => l.status === "Approved").length;
  const rejectedCount = leaves.filter((l) => l.status === "Rejected").length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Leave Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          {showForm ? "Cancel" : "+ Apply Leave"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-3xl font-bold mt-2 text-yellow-600">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Approved</p>
          <p className="text-3xl font-bold mt-2 text-green-600">{approvedCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Rejected</p>
          <p className="text-3xl font-bold mt-2 text-red-500">{rejectedCount}</p>
        </div>
      </div>

      {/* Apply Leave Form */}
      {showForm && (
        <form
          onSubmit={handleAddLeave}
          className="bg-white rounded-xl shadow p-6 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <select
            value={newLeave.employee}
            onChange={(e) => setNewLeave({ ...newLeave, employee: e.target.value })}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.name}>
                {emp.name}
              </option>
            ))}
          </select>
          <select
            value={newLeave.type}
            onChange={(e) => setNewLeave({ ...newLeave, type: e.target.value })}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Casual Leave</option>
            <option>Sick Leave</option>
            <option>Annual Leave</option>
          </select>
          <input
            type="date"
            value={newLeave.date}
            onChange={(e) => setNewLeave({ ...newLeave, date: e.target.value })}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium transition"
          >
            Submit Request
          </button>
        </form>
      )}

      {/* Leave Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3">Employee</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((lv) => (
              <tr key={lv.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-3 font-medium">{lv.employee}</td>
                <td className="px-6 py-3 text-gray-600">{lv.type}</td>
                <td className="px-6 py-3 text-gray-600">{lv.date}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[lv.status]}`}
                  >
                    {lv.status}
                  </span>
                </td>
                <td className="px-6 py-3 space-x-2">
                  {lv.status === "Pending" && (
                    <>
                      <button
                        onClick={() => handleStatusChange(lv.id, "Approved")}
                        className="text-green-600 hover:text-green-800 text-sm font-medium"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(lv.id, "Rejected")}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leave;