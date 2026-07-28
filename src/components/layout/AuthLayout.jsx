import { LockIcon, CheckIcon } from "../ui/icons";
import "./AuthLayout.css";

const highlights = [
  "AES-256 encrypted vault storage",
  "JWT-secured authenticated sessions",
  "Full control over every saved entry",
];

function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-layout">
      <aside className="auth-visual">
        <div className="auth-visual-content">
          <div className="auth-visual-brand">
            <span className="auth-visual-brand-icon">
              <LockIcon size={18} />
            </span>
            <span>Vault</span>
          </div>

          <h2 className="auth-visual-title">
            Your credentials, organized and secure.
          </h2>

          <ul className="auth-visual-list">
            {highlights.map((item) => (
              <li key={item}>
                <CheckIcon size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="auth-panel">
        <div className="auth-panel-inner fade-in-up">
          <div className="auth-brand-mobile">
            <LockIcon size={18} />
            <span>Vault</span>
          </div>

          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>

          {children}

          <p className="auth-footer">{footer}</p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
