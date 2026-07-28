import { useEffect, useState } from "react";

import {
  getVaults,
  createVault,
  updateVault,
  deleteVault,
} from "../services/vaultService";
import { parseApiError } from "../lib/errors";

import VaultForm from "../components/VaultForm";
import VaultRow from "../components/VaultRow";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import { LockIcon, PlusIcon, SearchIcon } from "../components/ui/icons";

import "./Dashboard.css";

function Dashboard() {
  const [vaults, setVaults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVault, setEditingVault] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [formFieldErrors, setFormFieldErrors] = useState({});

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchVaults();
  }, []);

  async function fetchVaults(showLoading = true) {
    if (showLoading) {
      setIsLoading(true);
    }

    setLoadError("");

    try {
      const data = await getVaults();
      setVaults(data);
    } catch (error) {
      setLoadError(parseApiError(error).message);
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  }

  function openCreateModal() {
    setEditingVault(null);
    setFormError("");
    setFormFieldErrors({});
    setIsModalOpen(true);
  }

  function openEditModal(vault) {
    setEditingVault(vault);
    setFormError("");
    setFormFieldErrors({});
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  async function handleFormSubmit(payload) {
    setIsSaving(true);
    setFormError("");
    setFormFieldErrors({});

    try {
      if (editingVault) {
        await updateVault(editingVault.id, payload);
      } else {
        await createVault(payload);
      }

      await fetchVaults(false);
      setIsModalOpen(false);
    } catch (error) {
      const parsed = parseApiError(error);
      setFormFieldErrors(parsed.fieldErrors);
      setFormError(parsed.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    setIsDeleting(true);

    try {
      await deleteVault(deleteTarget.id);
      await fetchVaults(false);
      setDeleteTarget(null);
    } catch (error) {
      setLoadError(parseApiError(error).message);
    } finally {
      setIsDeleting(false);
    }
  }

  const query = search.trim().toLowerCase();
  const filteredVaults = vaults
    .filter(
      (vault) =>
        !query ||
        vault.site.toLowerCase().includes(query) ||
        vault.username.toLowerCase().includes(query),
    )
    .sort((a, b) => a.site.localeCompare(b.site));

  return (
    <div className="page fade-in-up">
      <div className="page-header">
        <div>
          <h1 className="page-title">Your vault</h1>
          <p className="page-subtitle">
            {vaults.length} saved {vaults.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <PlusIcon size={16} />
          Add entry
        </Button>
      </div>

      {loadError && (
        <Alert variant="error" onDismiss={() => setLoadError("")}>
          {loadError}
        </Alert>
      )}

      <div className="toolbar">
        <div className="search-field">
          <SearchIcon size={16} />
          <input
            type="text"
            placeholder="Search by site or username"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search vault entries"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="state-block">
          <span className="spinner spinner--dark" />
        </div>
      ) : filteredVaults.length === 0 ? (
        <div className="state-block state-block-empty">
          <span className="state-icon">
            <LockIcon size={20} />
          </span>
          <p>
            {vaults.length === 0
              ? "You haven't saved any credentials yet."
              : "No entries match your search."}
          </p>
        </div>
      ) : (
        <div className="vault-table-wrap">
          <table className="vault-table">
            <thead>
              <tr>
                <th>Site</th>
                <th>Username</th>
                <th>Password</th>
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredVaults.map((vault) => (
                <VaultRow
                  key={vault.id}
                  vault={vault}
                  onEdit={openEditModal}
                  onDelete={setDeleteTarget}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingVault ? "Edit entry" : "Add entry"}
      >
        <VaultForm
          initialData={editingVault}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          isSubmitting={isSaving}
          fieldErrors={formFieldErrors}
          formError={formError}
        />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete entry"
        message={
          deleteTarget
            ? `Delete the saved credentials for "${deleteTarget.site}"? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete"
        isDangerous
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default Dashboard;
