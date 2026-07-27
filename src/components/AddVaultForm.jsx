import { useEffect, useState } from "react";
import "./AddVaultForm.css";

function AddVaultForm({ onSubmit, initialData = {} }) {
  const [site, setSite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setSite(initialData.site || "");
    setUsername(initialData.username || "");
    setPassword(initialData.password || "");
    setNotes(initialData.notes || "");
  }, [initialData]);

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      site,
      username,
      password,
      notes,
    });

    setSite("");
    setUsername("");
    setPassword("");
    setNotes("");
  }

  return (
    <form className="vault-form" onSubmit={handleSubmit}>
      <h2>{initialData.id ? "Edit Vault" : "Add Vault"}</h2>

      <input
        type="text"
        placeholder="Website"
        value={site}
        onChange={(e) => setSite(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <textarea
        placeholder="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button className="btn btn-primary" type="submit">
        {initialData.id ? "Update Vault" : "Save Vault"}
      </button>
    </form>
  );
}

export default AddVaultForm;