import React, { useState } from "react";

const LoginPage = ({ onSuccess }) => {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'un délai de connexion
    await new Promise(resolve => setTimeout(resolve, 1500));

    const fakeUser = {
      role,
      email,
      name:
        role === "teacher"
          ? "Enseignant"
          : role === "admin"
          ? "Administrateur"
          : "Étudiant",
    };

    setIsLoading(false);
    onSuccess(fakeUser);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* En-tête avec logo */}
        <div className="login-header">
          <div className="logo-container">
            <div className="logo-circle">
              <img
                src="/education.png"
                alt="Logo Smart EduBot"
                className="logo-image"
              />
            </div>
          </div>
          <h1 className="login-title">Connexion</h1>
          <p className="login-subtitle">
            Accédez à votre espace {role === "teacher" ? "enseignant" : role === "admin" ? "administrateur" : "étudiant"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Sélection du rôle */}
          <div className="form-section">
            <label className="section-label">Votre profil</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-btn ${role === "student" ? "role-btn-active" : ""}`}
                onClick={() => setRole("student")}
              >
                <span className="role-icon">🎓</span>
                Étudiant
              </button>
              <button
                type="button"
                className={`role-btn ${role === "teacher" ? "role-btn-active" : ""}`}
                onClick={() => setRole("teacher")}
              >
                <span className="role-icon">👨‍🏫</span>
                Enseignant
              </button>
              <button
                type="button"
                className={`role-btn ${role === "admin" ? "role-btn-active" : ""}`}
                onClick={() => setRole("admin")}
              >
                <span className="role-icon">⚙️</span>
                Admin
              </button>
            </div>
          </div>

          {/* Champs de formulaire */}
          <div className="form-section">
            <div className="input-group">
              <label className="input-label">Adresse email</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="exemple@etablissement.tn"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Mot de passe</label>
              <input
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Votre mot de passe"
              />
            </div>
          </div>

          {/* Bouton de connexion */}
          <button 
            type="submit" 
            className={`login-btn ${isLoading ? "login-btn-loading" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Connexion...
              </>
            ) : (
              "Se connecter"
            )}
          </button>

          {/* Lien mot de passe oublié */}
          <div className="forgot-password">
            <a href="#" className="forgot-link">Mot de passe oublié ?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;