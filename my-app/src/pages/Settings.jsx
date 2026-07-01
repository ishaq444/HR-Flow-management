function Settings() {
  const plans = [
    { name: "Free", price: "$0", limit: "Up to 5 employees", current: true },
    { name: "Pro", price: "$19/mo", limit: "Up to 50 employees", current: false },
    { name: "Enterprise", price: "Custom", limit: "Unlimited employees", current: false },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Account Preferences</h2>
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <p className="text-gray-700">Email Notifications</p>
          <input type="checkbox" defaultChecked className="w-5 h-5" />
        </div>
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <p className="text-gray-700">Dark Mode</p>
          <input type="checkbox" className="w-5 h-5" />
        </div>
        <div className="flex items-center justify-between py-3">
          <p className="text-gray-700">Auto Leave Approval</p>
          <input type="checkbox" className="w-5 h-5" />
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-4">Subscription Plan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-xl shadow p-6 text-center ${
              plan.current ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-2">{plan.price}</p>
            <p className={`mb-6 ${plan.current ? "text-gray-100" : "text-gray-500"}`}>
              {plan.limit}
            </p>
            <button
              className={`px-4 py-2 rounded-lg w-full font-medium ${
                plan.current
                  ? "bg-white text-blue-500"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {plan.current ? "Current Plan" : "Upgrade"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Settings;