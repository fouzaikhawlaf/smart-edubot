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
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    done: 0,
    late: 0
  });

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
      
      // Simulation des statistiques (à adapter avec votre API)
      setStats({
        total: data.total || 0,
        pending: Math.floor((data.total || 0) * 0.4),
        done: Math.floor((data.total || 0) * 0.35),
        late: Math.floor((data.total || 0) * 0.25)
      });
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
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet assignment ?")) return;
    try {
      await deleteAssignment(id);
      await load();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression");
    }
  };

  const handleRefresh = () => {
    load();
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const getStatusColor = (status) => {
    switch (status) {
      case 'done': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'late': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="assignments-page">
      {/* Header avec statistiques */}
      <div className="page-header">
        <div className="header-content">
          <div className="header-text">
            <h1 className="page-title">Gestion des Assignments</h1>
            <p className="page-subtitle">
              Gérez et suivez tous les devoirs des étudiants
            </p>
          </div>
          <div className="header-actions">
            <button className="btn btn-secondary" onClick={handleRefresh}>
              <span className="btn-icon">🔄</span>
              Actualiser
            </button>
            <button className="btn btn-primary" onClick={openCreateDialog}>
              <span className="btn-icon">+</span>
              Nouvel Assignment
            </button>
          </div>
        </div>

        {/* Cartes de statistiques */}
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon total">📚</div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Assignments</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pending">⏳</div>
            <div className="stat-content">
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-label">En Attente</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon done">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.done}</div>
              <div className="stat-label">Terminés</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon late">⚠️</div>
            <div className="stat-content">
              <div className="stat-value">{stats.late}</div>
              <div className="stat-label">En Retard</div>
            </div>
          </div>
        </div>
      </div>

      {/* Section de filtres et recherche */}
      <div className="filters-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Rechercher par matière, description..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
        </div>
        
        <div className="filters-group">
          <select
            className="filter-select"
            value={statut}
            onChange={(e) => {
              setPage(1);
              setStatut(e.target.value);
            }}
          >
            <option value="">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="done">Terminé</option>
            <option value="late">En retard</option>
          </select>
          
         
        </div>
      </div>

      {/* Tableau des assignments */}
      <div className="assignments-container">
        <div className="assignments-header">
          <h3>Liste des Assignments</h3>
          {loading && (
            <div className="loading-indicator">
              <div className="spinner"></div>
              Chargement...
            </div>
          )}
        </div>

        {loading && items.length === 0 ? (
          <div className="loading-state">
            <div className="spinner large"></div>
            <p>Chargement des assignments...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h4>Aucun assignment trouvé</h4>
            <p>
              {search || statut 
                ? "Aucun résultat ne correspond à vos critères de recherche." 
                : "Commencez par créer votre premier assignment."
              }
            </p>
            {!search && !statut && (
              <button className="btn btn-primary" onClick={openCreateDialog}>
                Créer un assignment
              </button>
            )}
          </div>
        ) : (
          <>
            <AssignmentList
              items={items}
              onEdit={openEditDialog}
              onDelete={handleDelete}
            />
            
            {/* Pagination */}
            <div className="pagination">
              <div className="pagination-info">
                Page {page} sur {totalPages} • {items.length} élément{items.length !== 1 ? 's' : ''} affiché{items.length !== 1 ? 's' : ''}
              </div>
              <div className="pagination-controls">
                <button
                  className="pagination-btn"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  ‹ Précédent
                </button>
                
                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .map((p, index, array) => {
                      const showEllipsis = index < array.length - 1 && array[index + 1] !== p + 1;
                      return (
                        <React.Fragment key={p}>
                          <button
                            className={`page-btn ${p === page ? 'active' : ''}`}
                            onClick={() => setPage(p)}
                          >
                            {p}
                          </button>
                          {showEllipsis && <span className="page-ellipsis">...</span>}
                        </React.Fragment>
                      );
                    })}
                </div>
                
                <button
                  className="pagination-btn"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Suivant ›
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Modal de création/édition */}
      {isDialogOpen && (
        <Modal
          title={editing ? "Modifier l'assignment" : "Créer un nouvel assignment"}
          onClose={closeDialog}
          size="large"
        >
          <AssignmentForm
            initialData={editing}
            onSubmit={handleSave}
            onCancel={closeDialog}
          />
        </Modal>
      )}
    </div>
  );
};

export default AssignmentsPage;