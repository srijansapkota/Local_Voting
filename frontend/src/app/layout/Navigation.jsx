import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useLogout } from "../../features/auth/hooks/useLogout";

const NAV_ITEMS = [
  { path: "/", label: "Home", description: "College Representatives" },
  { path: "/entities", label: "Integrations", description: "College Buildings" },
  { path: "/feedback", label: "Feedback", description: "College Events" },
];

const HIDDEN_ON = ["/login", "/signup"];

const navLinkClass = (active, size) =>
  `${size} rounded-md font-medium transition-colors duration-200 ${
    active ? "bg-purple-600 text-white" : "text-purple-400 hover:text-white hover:bg-purple-700"
  }`;

const Navigation = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { mutate: logout } = useLogout();

  if (HIDDEN_ON.includes(pathname)) return null;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-zinc-900 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <h1 className="text-xl font-bold text-purple-600">Local Voting</h1>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={navLinkClass(pathname === item.path, "px-3 py-2 text-sm")}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <button
                onClick={() => logout()}
                className="text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-purple-400 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-purple-400 hover:text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-zinc-800 border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={`block ${navLinkClass(pathname === item.path, "px-3 py-2 text-base")}`}
              >
                <div className="font-semibold">{item.label}</div>
                <div className="text-sm opacity-75">{item.description}</div>
              </Link>
            ))}
            <div className="pt-4 pb-3 border-t border-gray-700">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="block w-full text-left px-3 py-2 text-white bg-red-600 hover:bg-red-700 text-base font-medium transition-colors duration-200"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block px-3 py-2 text-purple-400 hover:text-white text-base font-medium transition-colors duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="block px-3 py-2 text-purple-400 hover:text-white text-base font-medium transition-colors duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
