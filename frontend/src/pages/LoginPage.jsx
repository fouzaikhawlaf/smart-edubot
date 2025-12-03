import React, { useState } from "react";
import { login } from "../api/authApi"; // 👈 à ajouter dans ton projet

const LoginPage = ({ onSuccess }) => {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      // appel backend
      const user = await login({ email, password });

      // vérifier que le rôle du backend correspond à ce que l’utilisateur a choisi
      if (user.role !== role) {
        setErrorMsg("Ce compte n'appartient pas à ce rôle.");
        setIsLoading(false);
        return;
      }

      // stocker session
      localStorage.setItem("user", JSON.stringify(user));

      setIsLoading(false);
      onSuccess(user);

    } catch (err) {
      setErrorMsg("Email ou mot de passe incorrect.");
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* En-tête */}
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
            Accédez à votre espace{" "}
            {role === "teacher"
              ? "enseignant"
              : role === "admin"
              ? "administrateur"
              : "étudiant"}
          </p>
        </div>

        {/* Message d’erreur */}
        {errorMsg && (
          <div className="error-box">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">

          {/* Sélecteur de rôle */}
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

          {/* Email */}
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

            {/* Password */}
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

          {/* Bouton */}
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

          <div className="forgot-password">
            <a href="#" className="forgot-link">Mot de passe oublié ?</a>
          </div>

        </form>
      </div>
    </div>
  );
};

export default LoginPage;
