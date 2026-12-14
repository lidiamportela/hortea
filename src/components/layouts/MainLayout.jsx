import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./MainLayout.css";

const links = [
  { to: "/", label: "Home" },
  //{ to: "/signup", label: "Sign up" }
  { to: "/menu", label: "Menu", role: "customer" },
  { to: "/manager", label: "Manager", role: "manager" },
  { to: "/kitchen", label: "Kitchen", role: "kitchen" },
];

export default function MainLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const visibleLinks = links.filter((link) => !link.role || link.role === user?.role);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <nav className="navbar-layout">
        <span className="brand">🌱 Hortea</span>

        <div>
          {visibleLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end>
              {link.label}
            </NavLink>
          ))}

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" end>
                Log in
              </NavLink>
              <NavLink to="/signup" end>
                Sign up
              </NavLink>
            </>
          ) : (
            <>
              {/* bloqueio por login de user */}
              <span className="user-name">
                {user.name} ({user.role})
              </span>
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          )}
        </div>
      </nav>

      <main className="main-layout">
        <Outlet />
      </main>

      <footer className="footer-layout">
        <p>© 2026 Hortea · Lídia Rodrigues Portela 🐱‍👤</p>
      </footer>
    </>
  );
}