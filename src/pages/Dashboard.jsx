import { useEffect, useState } from "react";
import "../App.css";
import "./Dashboard.css";

import AddVaultForm from "../components/AddVaultForm";

import {
  getVaults,
  createVault,
  updateVault,
  deleteVault,
} from "../services/vaultService";

function Dashboard() {
  const [vaults, setVaults] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingVault, setEditingVault] = useState(null);

  useEffect(() => {
    fetchVaults();
  }, []);

  async function fetchVaults() {
    try {
      const data = await getVaults();
      setVaults(data);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  }

  async function handleCreateVault(vaultData) {
    try {
      await createVault(vaultData);
      await fetchVaults();

      setShowForm(false);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  }

  async function handleUpdateVault(vaultData) {
    try {
      await updateVault(editingVault.id, vaultData);
      await fetchVaults();

      setEditingVault(null);
      setShowForm(false);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  }

  async function handleDeleteVault(id) {
    try {
      await deleteVault(id);
      await fetchVaults();
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  return (
    <div className="container">
      <h1 className="title">Password Manager</h1>

      <div className="top-bar">
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingVault(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? "Cancel" : "Add Vault"}
        </button>

        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {showForm && (
        <AddVaultForm
          initialData={editingVault || {}}
          onSubmit={
            editingVault
              ? handleUpdateVault
              : handleCreateVault
          }
        />
      )}

      <table>
        <thead>
          <tr>
            <th>Site</th>
            <th>Username</th>
            <th>Password</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {vaults.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No vaults found.
              </td>
            </tr>
          ) : (
            vaults.map((vault) => (
              <tr key={vault.id}>
                <td>{vault.site}</td>
                <td>{vault.username}</td>
                <td>{vault.password}</td>
                <td>{vault.notes}</td>

                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditingVault(vault);
                      setShowForm(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteVault(vault.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;