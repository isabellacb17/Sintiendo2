import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';
import AuthService from "../../services/AuthService";
import RegistroImage from '../../assets/Registro.jpeg';


function Register() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    tipoUsuario: 'nino_adolescente',  // ← CAMBIO NECESARIO
    aceptoTerminos: false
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

  // Validación de front
  if (formData.password !== formData.confirmPassword) {
    alert("Las contraseñas no coinciden");
    return;
  }

  const payload = {
    username: formData.nombre,
    email: formData.email,
    password: formData.password,
    role: formData.tipoUsuario
  };

  try {
    const resp = await AuthService.registerUser(payload);

    // Si el backend devuelve error controlado
    if (!resp.ok) {
      // Intentamos extraer un mensaje legible en varios formatos posibles
      let pretty = "Error desconocido";
      // 1) resp.errors (puede contener el body completo)
      const source = resp.errors ?? resp.data ?? resp;

      // 2) Si viene body.detail y es objeto {status, message, detail}
      const detail = source?.detail ?? source?.message ?? resp.message;
      if (typeof detail === "string") {
        pretty = detail;
      } else if (typeof detail === "object" && detail !== null) {
        // Priorizar campos comunes
        pretty = detail.message || detail.detail || JSON.stringify(detail);
      } else if (typeof source === "string") {
        pretty = source;
      } else {
        // fallback seguro
        try {
          pretty = JSON.stringify(source);
        } catch (err) {
          pretty = String(source);
        }
      }

      alert(`Error (${resp.status ?? ""}): ${pretty}`);
      return;
    }

    // Si todo ok
    AuthService.setToken(resp.data.access_token);
    alert("Usuario registrado con éxito");
    window.location.href = "/login";

  } catch (error) {
    // ERRORES NO CONTROLADOS: fallo de red, 500, backend caído, bug en servicio, etc.
    console.error("Registro error inesperado:", error);

    // Si axios lanzó y trae response, tratemos de leerlo
    const axiosResp = error?.response?.data;
    if (axiosResp) {
      let pretty = axiosResp.detail ?? axiosResp.message ?? axiosResp;
      if (typeof pretty === "object") {
        pretty = pretty.message || pretty.detail || JSON.stringify(pretty);
      }
      alert(`Error inesperado: ${pretty}`);
      return;
    }

    // fallback genérico
    alert("Ocurrió un error inesperado. Intenta nuevamente más tarde.");
  }
};

  return (
    <div className="register-container">
      <div className="background-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      <header className="register-header">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <span className="logo-text">SINTIENDO</span>
          </Link>
        </div>
        <div className="header-actions">
          <Link to="/login">
            <button className="btn-login-header">
              Iniciar Sesión
            </button>
          </Link>
        </div>
      </header>

      <div className="register-content">
        <div className="register-card">
          <div className="image-column">
            <div className="image-wrapper">
              <img 
                src={RegistroImage} 
                alt="Familia compartiendo momentos emocionales" 
                className="register-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
                }}
              />
              <div className="image-gradient-overlay"></div>
              <div className="image-content">
                <div className="welcome-badge">Bienvenido</div>
                <h2 className="image-title">Comienza Tu Viaje Emocional</h2>
                <p className="image-subtitle">
                  Donde cada sentimiento encuentra su voz y cada emoción su camino
                </p>
                <div className="feature-list">
                  <div className="feature-item">
                    <span className="feature-icon">🧠</span>
                    <span>Autoconocimiento emocional</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">💝</span>
                    <span>Conexión familiar</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">📈</span>
                    <span>Progreso medible</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-column">
            <div className="form-wrapper">
              <div className="form-header">
                <h1>Crear Cuenta</h1>
                <p>Únete a nuestra comunidad emocional</p>
              </div>

              <form onSubmit={handleSubmit} className="register-form">
                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="nombre" className="floating-label">
                      Nombre Completo
                    </label>
                    <span className="input-icon">👤</span>
                  </div>
                </div>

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

                <div className="form-row">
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
                  <div className="form-group">
                    <div className="input-container">
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder=" "
                        required
                      />
                      <label htmlFor="confirmPassword" className="floating-label">
                        Confirmar
                      </label>
                      <span className="input-icon">✅</span>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="select-label">Tipo de Usuario</label>
                  <div className="user-type-selector">
                    <button
                      type="button"
                      className={`user-type-btn ${formData.tipoUsuario === 'nino_adolescente' ? 'active' : ''}`}
                      onClick={() => setFormData({...formData, tipoUsuario: 'nino_adolescente'})}
                    >
                      <span className="user-icon">🧒</span>
                      <span>Niño/Adolescente</span>
                    </button>
                    <button
                      type="button"
                      className={`user-type-btn ${formData.tipoUsuario === 'adulto' ? 'active' : ''}`}
                      onClick={() => setFormData({...formData, tipoUsuario: 'adulto'})}
                    >
                      <span className="user-icon">👨‍💼</span>
                      <span>Adulto</span>
                    </button>
                  </div>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      id="aceptoTerminos"
                      name="aceptoTerminos"
                      checked={formData.aceptoTerminos}
                      onChange={handleChange}
                      required
                    />
                    <span className="checkmark"></span>
                    <span className="checkbox-text">
                      Acepto los <a href="/terminos" className="link">Términos de Servicio</a> y la <a href="/privacidad" className="link">Política de Privacidad</a>
                    </span>
                  </label>
                </div>

                <button type="submit" className="submit-button">
                  <span className="btn-text">Crear Cuenta</span>
                  <span className="btn-icon">🚀</span>
                </button>

                <div className="login-redirect">
                  <p>
                    ¿Ya tienes una cuenta? <Link to="/login" className="link">Inicia Sesión</Link>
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

export default Register;
