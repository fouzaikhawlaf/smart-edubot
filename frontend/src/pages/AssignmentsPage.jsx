import React, { useEffect, useState } from "react";
import {
  fetchAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment,
} from "../api/assignmentsApi";
import AssignmentList from "../components/AssignmentList";
import AssignmentForm from "../components/AssignmentForm";
import Modal from "../components/Modal";

const AssignmentsPage = () => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [search, setSearch] = useState("");
  const [statut, setStatut] = useState("");

  const [loading, setLoading] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchAssignments({
        page,
        pageSize,
        search: search || undefined,
        statut: statut || undefined,
      });

      setItems(data.items ?? data);
      setTotal(data.total ?? (data.items ? data.items.length : 0));
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement des assignments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, search, statut]);

  const openCreateDialog = () => {
    setEditing(null);
    setIsDialogOpen(true);
  };

  const openEditDialog = (assignment) => {
    setEditing(assignment);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditing(null);
  };

  const handleSave = async (payload) => {
    try {
      if (editing) {
        await updateAssignment(editing.id, payload);
      } else {
        await createAssignment(payload);
      }
      await load();
      closeDialog();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'enregistrement");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet assignment ?")) return;
    try {
      await deleteAssignment(id);
      await load();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <>
      <header className="app-header">
        <div>
          <div className="app-title">Smart EduBot – Assignments</div>
          <div className="app-subtitle">
            Liste des devoirs avec filtres, pagination et création via dialog.
          </div>
        </div>

        <button className="btn btn-primary" onClick={openCreateDialog}>
          + Ajouter un assignment
        </button>
      </header>

      {/* Filtres */}
      <div className="filters-row">
        <input
          className="input"
          type="text"
          placeholder="Rechercher (matière, description)"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
        <select
          className="select"
          value={statut}
          onChange={(e) => {
            setPage(1);
            setStatut(e.target.value);
          }}
        >
          <option value="">Tous les statuts</option>
          <option value="pending">pending</option>
          <option value="done">done</option>
          <option value="late">late</option>
        </select>
      </div>

      {/* Table des assignments */}
      <h3 style={{ margin: "12px 0 4px" }}>Liste des assignments</h3>
      {loading ? (
        <p>Chargement…</p>
      ) : (
        <>
          <AssignmentList
            items={items}
            onEdit={openEditDialog}
            onDelete={handleDelete}
          />
          <div className="pagination">
            <button
              className="btn btn-ghost"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ◀
            </button>
            <span>
              Page <strong>{page}</strong> / {totalPages}
            </span>
            <button
              className="btn btn-ghost"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              ▶
            </button>
          </div>
        </>
      )}

      {/* Dialog de création / édition */}
      {isDialogOpen && (
        <Modal
          title={editing ? "Modifier l'assignment" : "Créer un assignment"}
          onClose={closeDialog}
        >
          <AssignmentForm
            initialData={editing}
            onSubmit={handleSave}
            onCancel={closeDialog}
          />
        </Modal>
      )}
    </>
  );
};

export default AssignmentsPage;
