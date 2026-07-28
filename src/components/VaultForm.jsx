import { useState } from "react";
import TextField from "./ui/TextField";
import Button from "./ui/Button";
import Alert from "./ui/Alert";

function VaultForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
  fieldErrors = {},
  formError,
}) {
  const isEditing = Boolean(initialData?.id);

  const [site, setSite] = useState(initialData?.site ?? "");
  const [username, setUsername] = useState(initialData?.username ?? "");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState(initialData?.notes ?? "");

  function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      site: site.trim(),
      username: username.trim(),
      notes: notes.trim(),
    };

    if (!isEditing || password) {
      payload.password = password;
    }

    onSubmit(payload);
  }

  return (
    <form className="vault-form" onSubmit={handleSubmit} noValidate>
      {formError && <Alert variant="error">{formError}</Alert>}

      <TextField
        label="Website"
        value={site}
        onChange={(e) => setSite(e.target.value)}
        error={fieldErrors.site}
        required
      />

      <TextField
        label="Username or email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        error={fieldErrors.username}
        required
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErrors.password}
        placeholder={isEditing ? "Leave blank to keep current password" : ""}
        required={!isEditing}
        minLength={8}
      />

      <TextField
        as="textarea"
        label="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        error={fieldErrors.notes}
      />

      <div className="modal-actions">
        <Button
          variant="secondary"
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {isEditing ? "Save changes" : "Add entry"}
        </Button>
      </div>
    </form>
  );
}

export default VaultForm;
