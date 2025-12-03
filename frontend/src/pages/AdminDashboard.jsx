import React from "react";

const AdminDashboard = () => {
  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Espace Administrateur</h1>
        <p className="dashboard-subtitle">
          Gérez la plateforme Smart EduBot, les utilisateurs et les paramètres.
        </p>
      </div>

      {/* Cards */}
      <div className="dashboard-grid">

        <div className="dash-card">
          <div className="dash-icon admin-bg">🧑‍💼</div>
          <h3 className="dash-card-title">Gestion Utilisateurs</h3>
          <p className="dash-card-desc">
            Ajouter, modifier ou supprimer étudiants, enseignants et admins.
          </p>
          <button className="dash-btn">Gérer utilisateurs</button>
        </div>

        <div className="dash-card">
          <div className="dash-icon orange-bg">📘</div>
          <h3 className="dash-card-title">Gestion Matières</h3>
          <p className="dash-card-desc">
            Ajouter ou gérer les matières et les départements.
          </p>
          <button className="dash-btn">Gérer matières</button>
        </div>

        <div className="dash-card">
          <div className="dash-icon purple-bg">⚙️</div>
          <h3 className="dash-card-title">Paramètres plateforme</h3>
          <p className="dash-card-desc">
            Modifier les configurations générales du système.
          </p>
          <button className="dash-btn">Ouvrir paramètres</button>
        </div>

        <div className="dash-card">
          <div className="dash-icon yellow-bg">📨</div>
          <h3 className="dash-card-title">Messages & Contacts</h3>
          <p className="dash-card-desc">
            Voir les demandes, messages et réclamations des utilisateurs.
          </p>
          <button className="dash-btn">Voir messages</button>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
