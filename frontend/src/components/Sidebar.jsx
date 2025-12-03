import React from "react";

const Sidebar = ({
  currentPage,
  onChangePage,
  isLoggedIn,
  user,              // 👈 nouvel objet user { fullName, email, role }
  onLoginClick,
  onRegisterClick,
  onLogoutClick,
}) => {
  const roleLabel =
    user?.role === "teacher"
      ? "Enseignant"
      : user?.role === "admin"
      ? "Administrateur"
      : user?.role === "student"
      ? "Étudiant"
      : "Invité";

  return (
    <aside className="sidebar">
      {/* HEADER */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          {/* Logo éducation */}
          <img
            src="/education.png"
            alt="Logo Smart EduBot"
            className="logo-img"
          />
        </div>
        <div>
          <div className="sidebar-title">Smart EduBot</div>
          <div className="sidebar-subtitle">Plateforme éducative</div>
        </div>
      </div>

      {/* INFOS UTILISATEUR */}
      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {isLoggedIn ? "😊" : "🙂"}
        </div>
        <div>
          <div className="sidebar-username">
            {isLoggedIn
              ? user?.fullName || "Utilisateur connecté"
              : "Invité"}
          </div>
          <div className="sidebar-role">
            {roleLabel}
          </div>
          {isLoggedIn && user?.email && (
            <div className="sidebar-email">{user.email}</div>
          )}
        </div>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        {/* MENU ÉTUDIANT */}
        {isLoggedIn && user?.role === "student" && (
          <>
            <button
              className={
                "sidebar-item" +
                (currentPage === "student-dashboard"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("student-dashboard")}
            >
              🎓 Tableau de bord
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "assignments"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("assignments")}
            >
              📚 Mes devoirs
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "chat" ? " sidebar-item-active" : "")
              }
              onClick={() => onChangePage("chat")}
            >
              💬 Chat enseignant
            </button>
          </>
        )}

        {/* MENU ENSEIGNANT */}
        {isLoggedIn && user?.role === "teacher" && (
          <>
            <button
              className={
                "sidebar-item" +
                (currentPage === "teacher-dashboard"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("teacher-dashboard")}
            >
              📌 Tableau de bord
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "assignments"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("assignments")}
            >
              📝 Gérer les devoirs
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "chat" ? " sidebar-item-active" : "")
              }
              onClick={() => onChangePage("chat")}
            >
              👥 Chat / étudiants
            </button>
          </>
        )}

        {/* MENU ADMIN */}
        {isLoggedIn && user?.role === "admin" && (
          <>
            <button
              className={
                "sidebar-item" +
                (currentPage === "admin-dashboard"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("admin-dashboard")}
            >
              ⚙️ Dashboard admin
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "users" ? " sidebar-item-active" : "")
              }
              onClick={() => onChangePage("users")}
            >
              🧑‍💼 Gestion utilisateurs
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "assignments"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("assignments")}
            >
              📚 Devoirs
            </button>
          </>
        )}

        {/* MENU QUAND PAS CONNECTÉ */}
        {!isLoggedIn && (
          <>
            <button
              className={
                "sidebar-item" +
                (currentPage === "assignments"
                  ? " sidebar-item-active"
                  : "")
              }
              onClick={() => onChangePage("assignments")}
            >
              📚 Devoirs (démo)
            </button>

            <button
              className={
                "sidebar-item" +
                (currentPage === "chat" ? " sidebar-item-active" : "")
              }
              onClick={() => onChangePage("chat")}
            >
              💬 Chat (bientôt)
            </button>
          </>
        )}
      </nav>

      {/* FOOTER : LOGIN / LOGOUT */}
      <div className="sidebar-footer">
        {isLoggedIn ? (
          <button className="btn sidebar-auth-btn" onClick={onLogoutClick}>
            🔓 Logout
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
