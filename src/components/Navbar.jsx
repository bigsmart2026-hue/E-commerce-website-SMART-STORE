import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function NavBar() {
  const { currentUser, setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/home");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="flex items-center gap-3 px-4 h-16 max-w-screen-xl mx-auto">
        {/* Hamburger */}
        <button
          className="flex flex-col justify-center items-center w-8 h-8 gap-1.5 shrink-0"
          aria-label="Toggle menu"
        >
          <span className="block h-0.5 w-5 bg-gray-800 transition-all duration-300" />
          <span className="block h-0.5 w-5 bg-gray-800 transition-all duration-300" />
          <span className="block h-0.5 w-5 bg-gray-800 transition-all duration-300" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-0.5 shrink-0">
          <span className="font-extrabold text-2xl tracking-tight text-gray-900">SMART-STORE</span>
          <span className="text-red-600 text-xl">★</span>
        </Link>

        {/* Search Bar */}
        <div className="flex flex-1 items-center rounded-full border border-gray-200 bg-gray-100 overflow-hidden mx-2">
          <svg className="ml-3 text-gray-400 shrink-0 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search products, brands and categories"
            className="flex-1 bg-transparent px-3 py-2 text-sm outline-none text-gray-700 placeholder-gray-400"
          />
          <button className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 transition-colors">
            Search
          </button>
        </div>

        {/* Right Nav Links */}
        <nav className="flex items-center gap-5 shrink-0">
          {/* Account */}
          <NavLink
            to="/account"
            className={({ isActive }) =>
              `flex items-center gap-1 text-sm font-medium transition-colors ${isActive ? "text-red-600" : "text-gray-700 hover:text-red-600"}`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            Account
          </NavLink>

          {/* Help */}
          <NavLink
            to="/help"
            className={({ isActive }) =>
              `flex items-center gap-1 text-sm font-medium transition-colors ${isActive ? "text-red-600" : "text-gray-700 hover:text-red-600"}`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" />
            </svg>
            Help
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-1 text-sm font-medium transition-colors ${isActive ? "text-red-600" : "text-gray-700 hover:text-red-600 "}`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Cart
          </NavLink>

          {/* Logout button - only show when logged in */}
          {currentUser && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}