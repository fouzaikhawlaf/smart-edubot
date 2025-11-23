import React, { useState } from "react";

const RegisterPage = ({ onRegistered }) => {
  const [role, setRole] = useState("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (password !== confirm) {
      newErrors.confirm = "Les mots de passe ne correspondent pas";
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Adresse email invalide";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const payload = {
      role,
      fullName,
      email,
      password,
    };

    console.log("Inscription utilisateur :", payload);
    setIsLoading(false);
    alert("Inscription simulée avec succès. Vous pouvez maintenant vous connecter.");
    onRegistered();
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    console.log("Tentative de connexion avec Google...");
    
    setTimeout(() => {
      setIsLoading(false);
      alert("Redirection vers Google pour l'authentification");
    }, 1000);
  };

  const handleMicrosoftSignIn = () => {
    setIsLoading(true);
    console.log("Tentative de connexion avec Microsoft...");
    
    setTimeout(() => {
      setIsLoading(false);
      alert("Redirection vers Microsoft pour l'authentification");
    }, 1000);
  };

  const handleFacebookSignIn = () => {
    setIsLoading(true);
    console.log("Tentative de connexion avec Facebook...");
    
    setTimeout(() => {
      setIsLoading(false);
      alert("Redirection vers Facebook pour l'authentification");
    }, 1000);
  };

  return (
    <div className="register-container-wide">
      <div className="register-card-wide">
        {/* Layout en deux colonnes */}
        <div className="register-layout">
          {/* Colonne gauche - Logo et authentification sociale */}
          <div className="register-left">
            <div className="register-header">
              <div className="logo-container">
                <div className="logo-circle">
                  <img
                    src="/education.png"
                    alt="Logo Smart EduBot"
                    className="logo-image"
                  />
                </div>
              </div>
              <h1 className="register-title">Créer un compte</h1>
              <p className="register-subtitle">
                Rejoignez Smart EduBot en tant qu'étudiant, enseignant ou administrateur
              </p>
            </div>

            {/* Section d'authentification sociale */}
            <div className="social-auth-section">
              <div className="social-buttons">
                <button 
                  type="button" 
                  className="social-btn google-btn"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                >
                  <svg className="social-icon" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Google
                </button>

                <button 
                  type="button" 
                  className="social-btn microsoft-btn"
                  onClick={handleMicrosoftSignIn}
                  disabled={isLoading}
                >
                  <svg className="social-icon" viewBox="0 0 24 24">
                    <path d="M0 0h11v11H0V0zm12 0h12v11H12V0zM0 12h11v12H0V12zm12 0h12v12H12V12z" fill="#737373"/>
                  </svg>
                  Microsoft
                </button>

                <button 
                  type="button" 
                  className="social-btn facebook-btn"
                  onClick={handleFacebookSignIn}
                  disabled={isLoading}
                >
                  <svg className="social-icon" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
                  </svg>
                  Facebook
                </button>
              </div>

              <div className="separator">
                <span className="separator-text">ou créer avec email</span>
              </div>
            </div>
          </div>

          {/* Colonne droite - Formulaire */}
          <div className="register-right">
            <form onSubmit={handleSubmit} className="register-form">
              {/* Sélection du rôle */}
              <div className="form-section">
                <label className="section-label">Type de compte</label>
                <div className="role-selector-horizontal">
                  <button
                    type="button"
                    className={`role-btn-horizontal ${role === "student" ? "role-btn-active" : ""}`}
                    onClick={() => setRole("student")}
                  >
                    <span className="role-icon">🎓</span>
                    <span className="role-name">Étudiant</span>
                  </button>
                  <button
                    type="button"
                    className={`role-btn-horizontal ${role === "teacher" ? "role-btn-active" : ""}`}
                    onClick={() => setRole("teacher")}
                  >
                    <span className="role-icon">👨‍🏫</span>
                    <span className="role-name">Enseignant</span>
                  </button>
                  <button
                    type="button"
                    className={`role-btn-horizontal ${role === "admin" ? "role-btn-active" : ""}`}
                    onClick={() => setRole("admin")}
                  >
                    <span className="role-icon">⚙️</span>
                    <span className="role-name">Admin</span>
                  </button>
                </div>
              </div>

              {/* Champs de formulaire en grille */}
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
                  <label className="input-label">Adresse email</label>
                  <input
                    className={`form-input ${errors.email ? "input-error" : ""}`}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({...errors, email: ""});
                    }}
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
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({...errors, password: ""});
                    }}
                    required
                    placeholder="Minimum 6 caractères"
                  />
                  {errors.password && <div className="error-message">{errors.password}</div>}
                </div>

                <div className="input-group">
                  <label className="input-label">Confirmer le mot de passe</label>
                  <input
                    className={`form-input ${errors.confirm ? "input-error" : ""}`}
                    type="password"
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      if (errors.confirm) setErrors({...errors, confirm: ""});
                    }}
                    required
                    placeholder="Retapez votre mot de passe"
                  />
                  {errors.confirm && <div className="error-message">{errors.confirm}</div>}
                </div>
              </div>

              {/* Indicateur de force du mot de passe */}
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className={`strength-fill ${
                      password.length === 0 ? '' : 
                      password.length < 6 ? 'weak' : 
                      password.length < 8 ? 'medium' : 'strong'
                    }`}
                    style={{width: `${Math.min((password.length / 12) * 100, 100)}%`}}
                  ></div>
                </div>
                <div className="strength-text">
                  {password.length === 0 ? 'Force du mot de passe' :
                  password.length < 6 ? 'Faible' :
                  password.length < 8 ? 'Moyen' : 'Fort'}
                </div>
              </div>

              {/* Conditions et bouton */}
              <div className="form-actions">
                <div className="terms-section">
                  <label className="checkbox-label">
                    <input type="checkbox" required />
                    <span className="checkmark"></span>
                    J'accepte les <a href="#" className="terms-link">conditions d'utilisation</a>
                  </label>
                </div>

                <button 
                  type="submit" 
                  className={`register-btn ${isLoading ? "register-btn-loading" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="spinner"></div>
                      Création du compte...
                    </>
                  ) : (
                    "Créer mon compte"
                  )}
                </button>
              </div>

              {/* Lien vers connexion */}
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