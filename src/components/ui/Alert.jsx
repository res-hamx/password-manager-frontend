import { CloseIcon } from "./icons";
import "./ui.css";

function Alert({ variant = "error", children, onDismiss }) {
  if (!children) {
    return null;
  }

  return (
    <div className={`alert alert-${variant}`} role="alert">
      <span className="alert-message">{children}</span>
      {onDismiss && (
        <button
          type="button"
          className="alert-dismiss"
          onClick={onDismiss}
          aria-label="Dismiss message"
        >
          <CloseIcon size={14} />
        </button>
      )}
    </div>
  );
}

export default Alert;
