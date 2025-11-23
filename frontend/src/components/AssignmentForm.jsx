import React, { useEffect, useState } from "react";

const emptyForm = {
  matiere: "",
  description: "",
  dateLimite: "",
  teacherId: "",
  studentId: "",
  statut: "pending",
};

const AssignmentForm = ({ initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        matiere: initialData.matiere ?? "",
        description: initialData.description ?? "",
        dateLimite: initialData.dateLimite
          ? initialData.dateLimite.substring(0, 16) // ISO -> yyyy-MM-ddTHH:mm
          : "",
        teacherId: initialData.teacherId ?? "",
        studentId: initialData.studentId ?? "",
        statut: initialData.statut ?? "pending",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      matiere: form.matiere,
      description: form.description,
      dateLimite: new Date(form.dateLimite).toISOString(),
      teacherId: Number(form.teacherId),
      studentId: form.studentId ? Number(form.studentId) : null,
      statut: form.statut,
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label className="label">Matière</label>
          <input
            className="input"
            type="text"
            name="matiere"
            value={form.matiere}
            onChange={handleChange}
            required
            placeholder="Ex: Programmation C#"
          />
        </div>

        <div className="form-field">
          <label className="label">Date limite</label>
          <input
            className="input"
            type="datetime-local"
            name="dateLimite"
            value={form.dateLimite}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label className="label">Teacher ID</label>
          <input
            className="input"
            type="number"
            name="teacherId"
            value={form.teacherId}
            onChange={handleChange}
            required
            min="1"
          />
        </div>

        <div className="form-field">
          <label className="label">Student ID (optionnel)</label>
          <input
            className="input"
            type="number"
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            min="1"
          />
        </div>

        <div className="form-field" style={{ gridColumn: "1 / span 2" }}>
          <label className="label">Description</label>
          <textarea
            className="textarea"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            placeholder="Consignes pour l'étudiant..."
          />
        </div>

        <div className="form-field">
          <label className="label">Statut</label>
          <select
            className="select"
            name="statut"
            value={form.statut}
            onChange={handleChange}
          >
            <option value="pending">pending</option>
            <option value="done">done</option>
            <option value="late">late</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
          >
            Annuler
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {initialData ? "Enregistrer" : "Créer"}
        </button>
      </div>
    </form>
  );
};

export default AssignmentForm;
