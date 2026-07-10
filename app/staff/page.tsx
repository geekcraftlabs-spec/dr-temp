"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StaffLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Demo credentials – in production, this would validate against a database
  const DEMO_EMAIL = "staff@geekcraftlabs.com";
  const DEMO_PASSWORD = "demo123";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        // Store login state in sessionStorage (persists until tab closes)
        sessionStorage.setItem("staffLoggedIn", "true");
        sessionStorage.setItem("staffEmail", email);
        router.push("/staff/dashboard");
      } else {
        setError("Invalid email or password. Please try again.");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-blue-100/30">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0A66C2] rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              TJ
            </div>
            <h1 className="heading-serif text-3xl font-bold text-[#1A2A3A]">
              Staff Login
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Access your practice management dashboard
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-3 mb-6 text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="staff@geekcraftlabs.com"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0A66C2] text-white py-3.5 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "🔐 Login"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-400 text-center">
              Demo credentials: <br />
              <span className="font-mono text-gray-500">staff@geekcraftlabs.com</span> /{" "}
              <span className="font-mono text-gray-500">demo123</span>
            </p>
            <p className="text-xs text-gray-400 text-center mt-2">
              Interested in a full demo for your practice?{" "}
              <a
                href="https://wa.me/27684858415"
                target="_blank"
                rel="noopener"
                className="text-[#0A66C2] hover:underline"
              >
                Contact us
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}