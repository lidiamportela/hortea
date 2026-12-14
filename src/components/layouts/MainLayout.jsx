import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./MainLayout.css";

const links = [{ to: "/", label: "Home" }];
// { to: "/signup", label: "Sign up" }

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <>
      <nav className="navbar-layout">
        <span className="brand">🌱 Hortea</span>
        <div>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
          ))}

          {!user && <NavLink to="/signup" end>Sign up</NavLink>}
          {!user && <NavLink to="/login" end>Log in</NavLink>}
          {user && <button onClick={handleLogout}>Log out</button>}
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