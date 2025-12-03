import React, { useState } from "react";
import { registerUser } from "../api/authApi"; // ⬅️ Import API

const RegisterPage = ({ onRegistered }) => {
  const [role, setRole] = useState("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

  // ---------------------------------------------------
  // 🔍 Validation du formulaire
  // ---------------------------------------------------
  const validateForm = () => {
    const newErrors = {};

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Adresse email invalide";
    }

    if (password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (password !== confirm) {
      newErrors.confirm = "Les mots de passe ne correspondent pas";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------------------------------------------
  // 🔥 ENVOI AU BACKEND
  // ---------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!validateForm()) return;

    setIsLoading(true);

    const payload = {
      fullName,
      email,
      password,
      role, // student / teacher / admin
    };

    try {
      const user = await registerUser(payload);

      console.log("Utilisateur créé :", user);

      setIsLoading(false);

      alert("Compte créé avec succès 🔥\nVeuillez maintenant vous connecter.");
      onRegistered(); // Retour vers Login

    } catch (err) {
      setIsLoading(false);

      if (err.response?.status === 409) {
        setErrorMsg("Cet email est déjà utilisé.");
      } else {
        setErrorMsg("Erreur lors de l'inscription.");
      }
    }
  };

  // ---------------------------------------------------
  // ✨ Méthodes boutons sociaux (simulation)
  // ---------------------------------------------------
  const handleGoogleSignIn = () => alert("Google login bientôt disponible");
  const handleMicrosoftSignIn = () => alert("Microsoft login bientôt disponible");
  const handleFacebookSignIn = () => alert("Facebook login bientôt disponible");

  return (
    <div className="register-container-wide">
      <div className="register-card-wide">

        <div className="register-layout">

          {/* LEFT column */}
          <div className="register-left">
            <div className="register-header">
              <div className="logo-container">
                <div className="logo-circle">
                  <img src="/education.png" alt="Logo Smart EduBot" className="logo-image" />
                </div>
              </div>

              <h1 className="register-title">Créer un compte</h1>
              <p className="register-subtitle">
                Rejoignez Smart EduBot selon votre rôle
              </p>
            </div>

            {/* Social buttons */}
            <div className="social-auth-section">
              <div className="social-buttons">
                <button type="button" className="social-btn google-btn" onClick={handleGoogleSignIn}>
                  Google
                </button>

                <button type="button" className="social-btn microsoft-btn" onClick={handleMicrosoftSignIn}>
                  Microsoft
                </button>

                <button type="button" className="social-btn facebook-btn" onClick={handleFacebookSignIn}>
                  Facebook
                </button>
              </div>

              <div className="separator">
                <span className="separator-text">ou créer avec email</span>
              </div>
            </div>
          </div>

          {/* RIGHT column: FORM */}
          <div className="register-right">
            <form onSubmit={handleSubmit} className="register-form">

              {/* 🔥 Message erreur global */}
              {errorMsg && <div className="error-box">{errorMsg}</div>}

              {/* Role */}
              <div className="form-section">
                <label className="section-label">Type de compte</label>
                <div className="role-selector-horizontal">
                  <button type="button" className={`role-btn-horizontal ${role === "student" ? "role-btn-active" : ""}`} onClick={() => setRole("student")}>🎓 Étudiant</button>
                  <button type="button" className={`role-btn-horizontal ${role === "teacher" ? "role-btn-active" : ""}`} onClick={() => setRole("teacher")}>👨‍🏫 Enseignant</button>
                  <button type="button" className={`role-btn-horizontal ${role === "admin" ? "role-btn-active" : ""}`} onClick={() => setRole("admin")}>⚙️ Admin</button>
                </div>
              </div>

              {/* Form fields */}
              <div className="form-grid">
                <div className="input-group">
                  <label className="input-label">Nom complet</label>
                  <input
                    className="form-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Nom et prénom"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Email</label>
                  <input
                    className={`form-input ${errors.email ? "input-error" : ""}`}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="exemple@etablissement.tn"
                  />
                  {errors.email && <div className="error-message">{errors.email}</div>}
                </div>

                <div className="input-group">
                  <label className="input-label">Mot de passe</label>
                  <input
                    className={`form-input ${errors.password ? "input-error" : ""}`}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Minimum 6 caractères"
                  />
                  {errors.password && <div className="error-message">{errors.password}</div>}
                </div>

                <div className="input-group">
                  <label className="input-label">Confirmer</label>
                  <input
                    className={`form-input ${errors.confirm ? "input-error" : ""}`}
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                    placeholder="Retapez le mot de passe"
                  />
                  {errors.confirm && <div className="error-message">{errors.confirm}</div>}
                </div>
              </div>

              {/* Submit */}
              <button type="submit" className={`register-btn ${isLoading ? "register-btn-loading" : ""}`} disabled={isLoading}>
                {isLoading ? "Création du compte..." : "Créer mon compte"}
              </button>

              <div className="auth-redirect">
                <p>Déjà un compte ? <button type="button" className="redirect-link" onClick={onRegistered}>Se connecter</button></p>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
