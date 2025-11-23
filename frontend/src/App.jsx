import React, { useState } from "react";
import AssignmentsPage from "./pages/AssignmentsPage";
import Sidebar from "./components/Sidebar";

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

  const handleChangePage = (page) => {
    setCurrentPage(page);
  };

  const handleToggleAuth = () => {
    setIsLoggedIn((prev) => !prev);
  };

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        onChangePage={handleChangePage}
        isLoggedIn={isLoggedIn}
        onToggleAuth={handleToggleAuth}
      />

      <main className="app-main">
        <div className="app-container">
          {currentPage === "assignments" && <AssignmentsPage />}
          {currentPage === "chat" && <ChatPlaceholder />}
        </div>
      </main>
    </div>
  );
};

export default App;
