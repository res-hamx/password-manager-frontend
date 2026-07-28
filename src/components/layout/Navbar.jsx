import { useAuth } from "../../context/AuthContext";
import { LockIcon, LogOutIcon } from "../ui/icons";
import "./Navbar.css";

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-brand-icon">
            <LockIcon size={17} />
          </span>
          <span>Vault</span>
        </div>

        <div className="navbar-user">
          {user && (
            <div className="navbar-account">
              <span className="navbar-avatar">{getInitials(user.name)}</span>
              <span className="navbar-user-name">{user.name}</span>
            </div>
          )}
          <button
            type="button"
            className="navbar-logout"
            onClick={logout}
            aria-label="Log out"
          >
            <LogOutIcon size={16} />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
