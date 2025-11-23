import React from "react";

const Sidebar = ({ currentPage, onChangePage, isLoggedIn, onToggleAuth }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">🎓</div>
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
              {isLoggedIn ? "Étudiant" : "Non authentifié"}
            </div>
          </div>
        </div>

        <button className="btn sidebar-auth-btn" onClick={onToggleAuth}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
