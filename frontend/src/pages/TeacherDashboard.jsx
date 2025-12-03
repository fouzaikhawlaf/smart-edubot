import React from "react";

const TeacherDashboard = () => {
  return (
    <div className="dashboard-container">
      
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Espace Enseignant</h1>
        <p className="dashboard-subtitle">
          Bienvenue dans votre tableau de bord. Gérez vos classes et vos devoirs.
        </p>
      </div>

      {/* Cards */}
      <div className="dashboard-grid">

        <div className="dash-card">
          <div className="dash-icon teacher-bg">📚</div>
          <h3 className="dash-card-title">Mes Devoirs</h3>
          <p className="dash-card-desc">
            Créer, modifier et gérer les devoirs des étudiants.
          </p>
          <button className="dash-btn">Gérer les devoirs</button>
        </div>

        <div className="dash-card">
          <div className="dash-icon blue-bg">👥</div>
          <h3 className="dash-card-title">Mes Étudiants</h3>
          <p className="dash-card-desc">
            Voir la liste des étudiants associés à vos classes.
          </p>
          <button className="dash-btn">Voir les étudiants</button>
        </div>

        <div className="dash-card">
          <div className="dash-icon green-bg">📊</div>
          <h3 className="dash-card-title">Statistiques</h3>
          <p className="dash-card-desc">
            Analyse du taux de soumission, retard et avancement.
          </p>
          <button className="dash-btn">Afficher stats</button>
        </div>

      </div>
    </div>
  );
};

export default TeacherDashboard;
