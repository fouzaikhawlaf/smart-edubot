import React from "react";

const StudentDashboard = () => {
  // Données fictives pour l'interface (tu pourras les remplacer par des appels API)
  const nextAssignments = [
    {
      id: 1,
      matiere: "Programmation C#",
      titre: "TP – Gestion des fichiers",
      dateLimite: "20/12/2025",
      statut: "En cours",
    },
    {
      id: 2,
      matiere: "Base de données",
      titre: "Mini-projet – Modèle relationnel",
      dateLimite: "22/12/2025",
      statut: "Non commencé",
    },
  ];

  const progress = {
    total: 12,
    done: 8,
    late: 1,
  };

  const donePercent = Math.round((progress.done / progress.total) * 100);

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Espace Étudiant</h1>
        <p className="dashboard-subtitle">
          Retrouvez vos devoirs, vos progrès et vos ressources Smart EduBot.
        </p>
      </div>

      {/* Cards principales */}
      <div className="dashboard-grid">
        {/* Bloc progression */}
        <div className="dash-card">
          <div className="dash-icon green-bg">📈</div>
          <h3 className="dash-card-title">Mes progrès</h3>
          <p className="dash-card-desc">
            {progress.done} devoirs terminés sur {progress.total}.
          </p>
          <div className="progress-wrapper">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${donePercent}%` }}
              />
            </div>
            <div className="progress-label">{donePercent}% complété</div>
          </div>
        </div>

        {/* Bloc prochains devoirs */}
        <div className="dash-card">
          <div className="dash-icon blue-bg">📝</div>
          <h3 className="dash-card-title">Prochains devoirs</h3>
          <p className="dash-card-desc">
            Les devoirs à rendre dans les prochains jours.
          </p>
          <ul className="assignment-list">
            {nextAssignments.map((a) => (
              <li key={a.id} className="assignment-item">
                <div className="assignment-main">
                  <div className="assignment-title">{a.titre}</div>
                  <div className="assignment-sub">
                    <span className="assignment-subject">{a.matiere}</span>
                    <span className="assignment-date">
                      Pour le {a.dateLimite}
                    </span>
                  </div>
                </div>
                <span className="assignment-status">{a.statut}</span>
              </li>
            ))}
          </ul>
          <button className="dash-btn">Voir tous mes devoirs</button>
        </div>

        {/* Bloc accès rapide */}
        <div className="dash-card">
          <div className="dash-icon yellow-bg">🚀</div>
          <h3 className="dash-card-title">Accès rapide</h3>
          <p className="dash-card-desc">
            Accès direct aux sections importantes de la plateforme.
          </p>
          <div className="quick-links">
            <button className="quick-link-btn">📚 Mes devoirs</button>
            <button className="quick-link-btn">💬 Chat avec enseignant</button>
            <button className="quick-link-btn">👤 Mon profil</button>
            <button className="quick-link-btn">📅 Calendrier</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
