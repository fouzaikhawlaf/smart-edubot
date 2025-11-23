import React from "react";

const Sidebar = ({
  currentPage,
  onChangePage,
  isLoggedIn,
  onLoginClick,
  onRegisterClick,
  onLogoutClick,
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          {/* Logo education */}
        
        </div>
        <div>
          <div className="sidebar-title">Smart EduBot</div>
          <div className="sidebar-subtitle">Plateforme éducative</div>
        </div>
      </div>

      <nav className="sidebar-menu">
        <button
          className={
            "sidebar-item" +
            (currentPage === "assignments" ? " sidebar-item-active" : "")
          }
          onClick={() => onChangePage("assignments")}
        >
          📚 Devoirs
        </button>

        <button
          className={
            "sidebar-item" +
            (currentPage === "chat" ? " sidebar-item-active" : "")
          }
          onClick={() => onChangePage("chat")}
        >
          💬 Chat
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{isLoggedIn ? "😊" : "🙂"}</div>
          <div>
            <div className="sidebar-username">
              {isLoggedIn ? "Connecté" : "Invité"}
            </div>
            <div className="sidebar-role">
              {isLoggedIn ? "Profil utilisateur" : "Non authentifié"}
            </div>
          </div>
        </div>

        {isLoggedIn ? (
          <button className="btn sidebar-auth-btn" onClick={onLogoutClick}>
            Logout
          </button>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <button className="btn sidebar-auth-btn" onClick={onLoginClick}>
              Login
            </button>
            <button
              className="btn sidebar-auth-btn"
              style={{ backgroundColor: "#1d4ed8" }}
              onClick={onRegisterClick}
            >
              Inscription
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
