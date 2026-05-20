import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

export default function Home() {
  const [inputUsername, setInputUsername] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const { setCurrentUser } = useAuth();

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = async () => {
    if (!inputUsername || !inputPassword) {
      showToast("error", "Please enter both email/username and password.");
      return;
    }

    setIsLoading(true);
    setToast(null);

    try {
      const response = await fetch("https://ecommerce-api-v2-wd7q.onrender.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inputUsername, password: inputPassword }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        setCurrentUser(data.token);
        if (data.user) {
          localStorage.setItem("currentUser", JSON.stringify(data.user));
        }
        showToast("success", "Login successful! Redirecting…");
        setTimeout(() => navigate("/"), 1200);
      } else {
        showToast("error", data.message || "Invalid email/username or password. Please try again.");
      }
    } catch {
      showToast("error", "Invalid email/username or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-gray-100">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-1 mb-6">
            <span className="font-extrabold text-3xl tracking-tight text-gray-900">SMART-STORE</span>
            <span className="text-red-600 text-2xl">★</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mt-2 text-sm">Sign in to your SMART-STORE account</p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700 ml-1">Email or Username</label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl bg-gray-50 px-4 py-3.5 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-100 transition-all">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <input
                type="text"
                placeholder="Enter your email or username"
                value={inputUsername}
                onChange={(e) => setInputUsername(e.target.value)}
                className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl bg-gray-50 px-4 py-3.5 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-100 transition-all">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                type="password"
                placeholder="••••••••"
                value={inputPassword}
                onChange={(e) => setInputPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
              />
            </div>
          </div>

          {toast && (
            <div className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium ${
              toast.type === "success"
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-600"
            }`}>
              {toast.type === "success" ? "✓" : "✗"} {toast.message}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base rounded-2xl py-4 transition-all duration-200 shadow-lg shadow-red-200"
          >
            {isLoading ? "Signing in…" : "Sign In"}
          </button>

          <p className="text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to="/signup" className="text-red-600 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}