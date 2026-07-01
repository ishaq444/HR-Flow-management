import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          HRFlow — Manage Your Team Effortlessly
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
          Ek hi platform par employees, attendance, leaves aur performance manage karein.
          Simple, fast aur powerful HR management SaaS.
        </p>
        <Link
          to="/login"
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Get Started Free
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose HRFlow?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Employee Management</h3>
            <p className="text-gray-600">
              Apni team ka complete record ek jagah — easy search, add aur update.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Attendance Tracking</h3>
            <p className="text-gray-600">
              Daily attendance mark karein aur trends ko graphs ke sath dekhein.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Leave Management</h3>
            <p className="text-gray-600">
              Leave requests apply aur approve karna pehle se kahin zyada asaan.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Simple Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <div className="bg-white p-8 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-2">Free</h3>
            <p className="text-3xl font-bold mb-4">$0</p>
            <p className="text-gray-600 mb-6">Up to 5 employees</p>
            <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg w-full">
              Current Plan
            </button>
          </div>

          <div className="bg-blue-500 text-white p-8 rounded-xl shadow text-center scale-105">
            <h3 className="text-xl font-semibold mb-2">Pro</h3>
            <p className="text-3xl font-bold mb-4">$19/mo</p>
            <p className="mb-6">Up to 50 employees</p>
            <button className="bg-white text-blue-500 hover:bg-gray-100 px-4 py-2 rounded-lg w-full font-semibold">
              Upgrade
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
            <p className="text-3xl font-bold mb-4">Custom</p>
            <p className="text-gray-600 mb-6">Unlimited employees</p>
            <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg w-full">
              Contact Us
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 HRFlow. All rights reserved.
      </footer>

    </div>
  );
}

export default Landing;