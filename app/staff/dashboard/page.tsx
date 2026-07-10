"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// Mock data for the dashboard
const mockAppointments = [
  { id: 1, patient: "Thabo Nkosi", time: "09:00 AM", date: "2026-07-11", status: "Confirmed" },
  { id: 2, patient: "Sarah Mokoena", time: "10:30 AM", date: "2026-07-11", status: "Pending" },
  { id: 3, patient: "David Ngobeni", time: "02:00 PM", date: "2026-07-11", status: "Confirmed" },
  { id: 4, patient: "Tshepo Dlamini", time: "04:00 PM", date: "2026-07-11", status: "New" },
];

const mockStats = [
  { label: "Today's Appointments", value: "12", icon: "📅" },
  { label: "Total Patients", value: "2,847", icon: "👤" },
  { label: "Pending Approvals", value: "5", icon: "⏳" },
  { label: "Revenue This Month", value: "R45,200", icon: "💰" },
];

export default function StaffDashboardPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const isMounted = useRef(true);

  useEffect(() => {
    // Mark component as mounted
    isMounted.current = true;

    const email = sessionStorage.getItem("staffEmail") || "Staff";
    if (isMounted.current) {
      setUserEmail(email);
    }

    // If not logged in, redirect to login
    const loggedIn = sessionStorage.getItem("staffLoggedIn") === "true";
    if (!loggedIn && isMounted.current) {
      router.push("/staff");
    }

    // Cleanup function – marks component as unmounted
    return () => {
      isMounted.current = false;
    };
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("staffLoggedIn");
    sessionStorage.removeItem("staffEmail");
    router.push("/staff");
  };

  return (
    <div className="pt-20 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="heading-serif text-3xl font-bold text-[#1A2A3A]">
              Staff Dashboard
            </h1>
            <p className="text-gray-500 text-sm">
              Welcome back, <span className="font-semibold text-[#1A2A3A]">{userEmail}</span>
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-50 text-red-600 px-6 py-2.5 rounded-2xl font-semibold hover:bg-red-100 transition border border-red-200"
          >
            🚪 Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {mockStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100/30 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <p className="text-2xl font-bold text-[#1A2A3A]">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Appointments Table */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-blue-100/30">
            <h2 className="font-semibold text-lg text-[#1A2A3A] mb-4">
              📋 Upcoming Appointments
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-left text-gray-500">
                    <th className="pb-3 font-semibold">Patient</th>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Time</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAppointments.map((apt) => (
                    <tr key={apt.id} className="border-b border-gray-50">
                      <td className="py-3 font-medium text-[#1A2A3A]">{apt.patient}</td>
                      <td className="py-3 text-gray-600">{apt.date}</td>
                      <td className="py-3 text-gray-600">{apt.time}</td>
                      <td className="py-3">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${
                            apt.status === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : apt.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              <button className="text-[#0A66C2] text-sm font-medium hover:underline">
                View All Appointments →
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-blue-100/30">
            <h2 className="font-semibold text-lg text-[#1A2A3A] mb-4">
              ⚡ Quick Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full bg-[#0A66C2] text-white px-4 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg">
                + New Appointment
              </button>
              <button className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-2xl font-semibold hover:bg-gray-200 transition">
                👤 Add Patient
              </button>
              <button className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-2xl font-semibold hover:bg-gray-200 transition">
                📊 Generate Report
              </button>
              <button className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-2xl font-semibold hover:bg-gray-200 transition">
                💬 Message Patients
              </button>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center">
                  💡 Full demo features available upon request
                </p>
                <a
                  href="https://wa.me/27684858415"
                  target="_blank"
                  rel="noopener"
                  className="block text-center text-sm text-[#0A66C2] font-medium hover:underline mt-2"
                >
                  Contact us to unlock more →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-xs text-gray-400">
          <p>Demo Dashboard • Dr. T.J Makasi Practice</p>
          <p className="mt-1">Built by <span className="text-gray-500">Geekcraft Labs</span></p>
        </div>
      </div>
    </div>
  );
}