import React, { useState } from "react";
import AssignmentsPage from "./pages/AssignmentsPage";
import Sidebar from "./components/Sidebar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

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
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = (user) => {
    console.log("Utilisateur connecté :", user);
    setIsLoggedIn(true);
    setCurrentPage("assignments");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("login");
  };

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        onChangePage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setCurrentPage("login")}
        onRegisterClick={() => setCurrentPage("register")}
        onLogoutClick={handleLogout}
      />

      <main className="app-main">
        <div className="app-container">
          {currentPage === "assignments" && <AssignmentsPage />}
          {currentPage === "chat" && <ChatPlaceholder />}
          {currentPage === "login" && (
            <LoginPage onSuccess={handleLoginSuccess} />
          )}
          {currentPage === "register" && (
            <RegisterPage onRegistered={() => setCurrentPage("login")} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
