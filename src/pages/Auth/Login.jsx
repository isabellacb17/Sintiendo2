import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [recordarme, setRecordarme] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const imageUrl = 'https://images.pexels.com/photos/1741231/pexels-photo-1741231.jpeg';
  const navigate = useNavigate();

  const onInputChange = (field, event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Limpiar error cuando el usuario escriba
    if (error) setError('');
  };

  const onCheckboxChange = (event) => {
    setRecordarme(event.target.checked);
  };

  const onImageError = (event) => {
    const fallback = 'https://images.pexels.com/photos/1741231/pexels-photo-1741231.jpeg';
    if (event.target.src !== fallback) {
      console.warn('🧩 Imagen no encontrada. Usando fallback.');
      event.target.src = fallback;
    }
  };

  // Función mejorada para verificar credenciales
  const verifyCredentials = (email, password) => {
    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      console.log('Usuarios registrados:', users);
      
      // Buscar usuario por email (case insensitive)
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        throw new Error('No existe una cuenta con este correo electrónico');
      }
      
      // Verificar contraseña
      if (user.password !== password) {
        throw new Error('La contraseña es incorrecta');
      }
      
      // Verificar que el usuario esté activo
      if (user.isActive === false) {
        throw new Error('Esta cuenta está desactivada');
      }
      
      return user;
    } catch (error) {
      console.error('Error al verificar credenciales:', error);
      throw error;
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    console.log('[LOGIN] onSubmit() ejecutado');
    console.log('[LOGIN] Datos:', formData);
    
    if (!formData.email || !formData.password) {
      setError('Por favor, completa todos los campos');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      console.log('[LOGIN] Verificando credenciales...');
      
      // Verificar credenciales en localStorage
      const user = verifyCredentials(formData.email, formData.password);
      
      console.log('[LOGIN] Login exitoso - Usuario:', user);
      
      // Crear sesión de usuario
      const userSession = {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        isLoggedIn: true,
        loginTime: new Date().toISOString()
      };
      
      // Guardar sesión en localStorage
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      
      if (recordarme) {
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('rememberMe');
      }

      const userRole = user.role.toLowerCase(); // Normalizar el rol a minúsculas
      console.log('🎯 [LOGIN] Rol final para redirección:', userRole);

      // Redirección basada en el rol con verificación más robusta
      if (userRole === 'niño' || userRole === 'nino' || userRole === 'niño/adolescente') {
        console.log('🔄 Redirigiendo a página de niño');
        navigate('/index-nino');
      } else if (userRole === 'adulto' || userRole === 'adult') {
        console.log('🔄 Redirigiendo a página de adulto');
        navigate('/index-adulto');
      } else {
        console.warn('⚠️ Rol no reconocido, redirigiendo a página por defecto');
        navigate('/index-adulto');
      }
      
    } catch (error) {
      console.error('[LOGIN] Error:', error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="background-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      <header className="login-header">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <span className="logo-text">SINTIENDO</span>
          </Link>
        </div>
        <div className="header-actions">
          <Link to="/register">
            <button className="btn-register-header">
              Crear Cuenta
            </button>
          </Link>
        </div>
      </header>

      <div className="login-content">
        <div className="login-card">
          <div className="image-column">
            <div className="image-wrapper">
              <img 
                src={imageUrl} 
                onError={onImageError} 
                alt="Persona meditando y reflexionando"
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
                    <span className="feature-icon">📊</span>
                    <span className="feature-text">Revisa tu progreso</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">🎯</span>
                    <span className="feature-text">Accede a tus metas</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">📈</span>
                    <span className="feature-text">Continúa tu crecimiento</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-column">
            <div className="form-wrapper">
              <div className="form-header">
                <h1>Iniciar Sesión</h1>
                <p>Accede a tu cuenta personal</p>
              </div>

              {/* Mostrar error */}
              {error && (
                <div className="error-message" style={{
                  background: '#FEE2E2',
                  color: '#DC2626',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  textAlign: 'center',
                  border: '1px solid #FECACA'
                }}>
                  {error}
                </div>
              )}

              <form onSubmit={onSubmit} className="login-form">
                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => onInputChange('email', e)}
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
                      onChange={(e) => onInputChange('password', e)}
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
                        checked={recordarme}
                        onChange={onCheckboxChange}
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

                <button 
                  type="submit" 
                  className="submit-button" 
                  disabled={isLoading}
                >
                  <span className="btn-text">
                    {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                  </span>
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
};

export default Login;