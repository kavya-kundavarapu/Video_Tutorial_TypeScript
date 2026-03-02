import { Link, useLocation } from "react-router-dom";

export function AppHeader() {
  const location = useLocation();

  // Hide header on login pages
  const hideHeader =
    location.pathname === "/user-login" || location.pathname === "/admin-login";

  if (hideHeader) return null;

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">
        🎓 VidLearn
      </Link>

      <span className="text-light small">Video Learning Platform</span>
    </nav>
  );
}
