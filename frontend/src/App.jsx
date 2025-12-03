import React, { useState } from "react";
import AssignmentsPage from "./pages/AssignmentsPage";
import Sidebar from "./components/Sidebar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

const ChatPlaceholder = () => (
  <div>
    <h2>Chat (à venir)</h2>
    <p className="text-muted">
      Ici tu pourras intégrer plus tard le chat Smart EduBot (avec ton bot IA).
    </p>
  </div>
);

const App = () => {
  const [currentPage, setCurrentPage] = useState("assignments");
  const [user, setUser] = useState(null); // 👈 utilisateur connecté (ou null)

  // booléen dérivé : connecté ou pas
  const isLoggedIn = !!user;

  const handleLoginSuccess = (userData) => {
    setUser(userData);

    // Redirection selon le rôle
    if (userData.role === "teacher") setCurrentPage("teacher-dashboard");
    else if (userData.role === "admin") setCurrentPage("admin-dashboard");
    else setCurrentPage("student-dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("login");
  };

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        onChangePage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        user={user}  // 👈 on passe maintenant l'objet user
        onLoginClick={() => setCurrentPage("login")}
        onRegisterClick={() => setCurrentPage("register")}
        onLogoutClick={handleLogout}
      />

      <main className="app-main">
        <div className="app-container">
          {/* Pages globales */}
          {currentPage === "assignments" && <AssignmentsPage />}

          {currentPage === "chat" && <ChatPlaceholder />}

          {currentPage === "login" && (
            <LoginPage onSuccess={handleLoginSuccess} />
          )}

          {currentPage === "register" && (
            <RegisterPage onRegistered={() => setCurrentPage("login")} />
          )}

          {/* Dashboards par rôle */}
          {currentPage === "teacher-dashboard" &&
            user?.role === "teacher" && <TeacherDashboard />}

          {currentPage === "admin-dashboard" &&
            user?.role === "admin" && <AdminDashboard />}

          {currentPage === "student-dashboard" &&
            user?.role === "student" && <StudentDashboard />}
        </div>
      </main>
    </div>
  );
};

export default App;
