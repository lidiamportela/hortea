import { NavLink, Outlet } from "react-router-dom";
import "./MainLayout.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/signup", label: "Sign up" }
];

export default function MainLayout() {
  return (
    <>
      <nav className="navbar-layout">
        <span className="brand">🌱 Hortea</span>

        <div>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end>
              {link.label}
            </NavLink>
          ))}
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