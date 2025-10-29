import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';
import LoginImage from '../../assets/Login.jpeg';
import AuthService from "../../services/AuthService"; 

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    recordarme: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { ok, data, message } = await AuthService.loginUser({
      email: formData.email,
      password: formData.password
    });

    if (!ok) {
      alert(message); 
      return;
    }

    // Guarda token y TODO el usuario
    AuthService.setToken(data.access_token);
    AuthService.setUser(data);

    // VERIFICAR TIPO DE USUARIO Y REDIRIGIR
    const user = AuthService.getUser();
    
    // Si el usuario es adulto, redirigir al perfil de administrador
    if (user && user.role === 'adulto') {
      window.location.href = "/profile";
    } else {
      // Si es niño/adolescente, redirigir al IndexNino
      window.location.href = "/index-nino";
    }
  };

  // Iconos SVG como componentes
  const ChartIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 20V10M18 20V4M6 20v-4"/>
    </svg>
  );

  const TargetIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  );

  const GrowthIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  );

  return (
    <div className="login-container">
      {/* Fondo decorativo */}
      <div className="background-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      {/* Header elegante */}
      <header className="login-header">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <span className="logo-text">SINTIENDO</span>
          </Link>
        </div>
        <div className="header-actions">
          <Link to="/registro">
            <button className="btn-register-header">
              Crear Cuenta
            </button>
          </Link>
        </div>
      </header>

      <div className="login-content">
        {/* Tarjeta principal con diseño premium */}
        <div className="login-card">
          {/* Columna de imagen con overlay elegante */}
          <div className="image-column">
            <div className="image-wrapper">
              <img 
                src={LoginImage} 
                alt="Persona meditando y reflexionando" 
                className="login-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1491895200222-0f4d1d8e045f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
                }}
              />
              <div className="image-gradient-overlay"></div>
              <div className="image-content">
                <div className="welcome-badge">
                  Bienvenido de Nuevo
                </div>
                <h2 className="image-title">
                  Continúa Tu Viaje Emocional
                </h2>
                <p className="image-subtitle">
                  Retoma donde lo dejaste y sigue creciendo emocionalmente
                </p>
                <div className="feature-list">
                  <div className="feature-item">
                    <span className="feature-icon">
                      <ChartIcon />
                    </span>
                    <span>Revisa tu progreso</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">
                      <TargetIcon />
                    </span>
                    <span>Accede a tus metas</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">
                      <GrowthIcon />
                    </span>
                    <span>Continúa tu crecimiento</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna del formulario con diseño refinado */}
          <div className="form-column">
            <div className="form-wrapper">
              <div className="form-header">
                <h1>Iniciar Sesión</h1>
                <p>Accede a tu cuenta personal</p>
              </div>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="email" className="floating-label">
                      Correo Electrónico
                    </label>
                    <span className="input-icon">✉️</span>
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="password" className="floating-label">
                      Contraseña
                    </label>
                    <span className="input-icon">🔒</span>
                  </div>
                </div>

                <div className="form-options">
                  <div className="checkbox-group">
                    <label className="checkbox-container">
                      <input
                        type="checkbox"
                        id="recordarme"
                        name="recordarme"
                        checked={formData.recordarme}
                        onChange={handleChange}
                      />
                      <span className="checkmark"></span>
                      <span className="checkbox-text">
                        Recordarme
                      </span>
                    </label>
                  </div>
                  <Link to="/olvide-password" className="forgot-password">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>

                <button type="submit" className="submit-button">
                  <span className="btn-text">Iniciar Sesión</span>
                  <span className="btn-icon">🔑</span>
                </button>

                <div className="divider">
                  <span>o continúa con</span>
                </div>

                <div className="social-login">
                  <button type="button" className="social-btn google-btn">
                    <span className="social-icon">🔍</span>
                    <span className="social-text">Google</span>
                  </button>
                  <button type="button" className="social-btn apple-btn">
                    <span className="social-icon">🍎</span>
                    <span className="social-text">Apple</span>
                  </button>
                </div>

                <div className="register-redirect">
                  <p>
                    ¿No tienes una cuenta? <Link to="/register" className="link">Regístrate</Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;