import React from "react";

const getStatusClass = (statut) => {
  if (!statut) return "badge";
  const s = statut.toLowerCase();
  if (s === "done") return "badge badge-done";
  if (s === "late") return "badge badge-late";
  return "badge badge-pending";
};

const AssignmentList = ({ items, onEdit, onDelete }) => {
  if (!items || items.length === 0) {
    return <p className="text-muted">Aucun devoir trouvé.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Matière</th>
            <th>Description</th>
            <th>Date limite</th>
            <th>Statut</th>
            <th>Prof / Élève</th>
            <th>Créé le</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.matiere}</td>
              <td>{a.description}</td>
              <td>{new Date(a.dateLimite).toLocaleString()}</td>
              <td>
                <span className={getStatusClass(a.statut)}>{a.statut}</span>
              </td>
              <td>
                <span className="chip">T: {a.teacherId}</span>{" "}
                {a.studentId != null && <span className="chip">S: {a.studentId}</span>}
              </td>
              <td>{new Date(a.createdAt).toLocaleString()}</td>
              <td>
                <button className="btn btn-ghost" onClick={() => onEdit(a)}>
                  ✏️
                </button>
                <button
                  className="btn btn-ghost"
                  style={{ color: "#b91c1c" }}
                  onClick={() => onDelete(a.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignmentList;
