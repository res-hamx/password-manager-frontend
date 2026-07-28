import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, PencilIcon, TrashIcon } from "./ui/icons";

const AVATAR_PALETTE = [
  { bg: "#e0e7ff", fg: "#3730a3" },
  { bg: "#dbeafe", fg: "#1d4ed8" },
  { bg: "#dcfce7", fg: "#15803d" },
  { bg: "#fef3c7", fg: "#92400e" },
  { bg: "#fce7f3", fg: "#9d174d" },
  { bg: "#e0f2fe", fg: "#0369a1" },
  { bg: "#ede9fe", fg: "#6d28d9" },
];

function getAvatarStyle(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const { bg, fg } = AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
  return { backgroundColor: bg, color: fg };
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function VaultRow({ vault, onEdit, onDelete }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(copyTimeoutRef.current);
  }, []);

  async function handleCopy(field, value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }

    setCopiedField(field);
    clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopiedField(null), 1500);
  }

  return (
    <tr>
      <td>
        <div className="site-cell">
          <span className="site-avatar" style={getAvatarStyle(vault.site)}>
            {vault.site.charAt(0).toUpperCase()}
          </span>
          <div>
            <div className="vault-site">{vault.site}</div>
            <div className="vault-meta">
              Updated {formatDate(vault.updatedAt)}
            </div>
          </div>
        </div>
      </td>

      <td>
        <div className="cell-with-action">
          <span>{vault.username}</span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => handleCopy("username", vault.username)}
            aria-label="Copy username"
          >
            {copiedField === "username" ? (
              <CheckIcon size={15} />
            ) : (
              <CopyIcon size={15} />
            )}
          </button>
        </div>
      </td>

      <td>
        <div className="cell-with-action">
          <span className="vault-password">
            {isPasswordVisible ? vault.password : "••••••••"}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsPasswordVisible((value) => !value)}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
          >
            {isPasswordVisible ? (
              <EyeOffIcon size={15} />
            ) : (
              <EyeIcon size={15} />
            )}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => handleCopy("password", vault.password)}
            aria-label="Copy password"
          >
            {copiedField === "password" ? (
              <CheckIcon size={15} />
            ) : (
              <CopyIcon size={15} />
            )}
          </button>
        </div>
      </td>

      <td className="vault-notes" title={vault.notes || undefined}>
        {vault.notes || "—"}
      </td>

      <td>
        <div className="row-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(vault)}
            aria-label="Edit entry"
          >
            <PencilIcon size={16} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-danger"
            onClick={() => onDelete(vault)}
            aria-label="Delete entry"
          >
            <TrashIcon size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default VaultRow;
