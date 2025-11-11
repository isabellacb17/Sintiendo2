import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    role: 'adulto',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const setRole = (role) => {
    setFormData(prev => ({ ...prev, role }));
  };

  const onInputChangeSimple = (field, event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    // Limpiar error cuando el usuario empiece a escribir
    if (error) setError('');
  };

  const onCheckboxChange = (event) => {
    setFormData(prev => ({
      ...prev,
      acceptTerms: event.target.checked
    }));
  };

  const onImageError = (event) => {
    event.target.src = 'https://images.pexels.com/photos/3661356/pexels-photo-3661356.jpeg';
  };

  // Función para obtener usuarios del localStorage
  const getUsersFromStorage = () => {
    try {
      const users = localStorage.getItem('registeredUsers');
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      return [];
    }
  };

  // Función para guardar usuarios en el localStorage
  const saveUserToStorage = (user) => {
    try {
      const users = getUsersFromStorage();
      
      // Verificar si el usuario ya existe
      const userExists = users.some(u => u.email === user.email);
      if (userExists) {
        throw new Error('Ya existe un usuario con este correo electrónico');
      }

      // Agregar nuevo usuario
      users.push(user);
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Error al guardar usuario:', error);
      throw error;
    }
  };

  // Función para validar el formulario
  const validateForm = () => {
    if (!formData.username.trim()) {
      return 'El nombre completo es obligatorio';
    }
    
    if (!formData.email.trim()) {
      return 'El correo electrónico es obligatorio';
    }
    
    // Validación simple de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return 'Por favor ingresa un correo electrónico válido';
    }
    
    if (!formData.password) {
      return 'La contraseña es obligatoria';
    }
    
    if (formData.password.length < 6) {
      return 'La contraseña debe tener al menos 6 caracteres';
    }
    
    if (formData.password !== formData.confirmPassword) {
      return 'Las contraseñas no coinciden';
    }
    
    if (!formData.acceptTerms) {
      return 'Debes aceptar los términos y condiciones';
    }
    
    return null;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Validar formulario
      const validationError = validateForm();
      if (validationError) {
        setError(validationError);
        setIsLoading(false);
        return;
      }

      // Simular registro
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Crear objeto de usuario
      const user = {
        id: Date.now().toString(),
        role: formData.role,
        username: formData.username.trim(),
        email: formData.email.toLowerCase().trim(),
        password: formData.password,
        createdAt: new Date().toISOString(),
        isActive: true
      };

      // Guardar usuario en localStorage
      saveUserToStorage(user);

      console.log('Usuario registrado exitosamente:', {
        ...user,
        password: '***'
      });

      // Mostrar mensaje de éxito y redirigir al login
      alert('¡Cuenta creada exitosamente! Por favor inicia sesión.');
      
      // Redirigir a la página de login
      navigate('/login');

    } catch (error) {
      console.error('Error en registro:', error);
      setError(error.message || 'Error al registrar el usuario. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      {/* Fondo decorativo */}
      <div className="background-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      {/* Header */}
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
        {/* Tarjeta principal */}
        <div className="register-card">
          {/* Columna de imagen */}
          <div className="image-column">
            <div className="image-wrapper">
              <img 
                src="../assets/Registro.jpeg" 
                alt="Familia compartiendo momentos emocionales" 
                className="register-image"
                onError={onImageError}
              />
              <div className="image-gradient-overlay"></div>
              <div className="image-content">
                <div className="welcome-badge">
                  Bienvenido
                </div>
                <h2 className="image-title">
                  Comienza Tu Viaje Emocional
                </h2>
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

          {/* Columna del formulario */}
          <div className="form-column">
            <div className="form-wrapper">
              <div className="form-header">
                <h1>Crear Cuenta</h1>
                <p>Únete a nuestra comunidad emocional</p>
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

              <form onSubmit={onSubmit} className="register-form">
                {/* Selector de Tipo de Usuario */}
                <div className="form-group">
                  <label className="select-label">Tipo de Usuario</label>
                  <div className="user-type-selector">
                    <button
                      type="button"
                      className={`user-type-btn ${formData.role === 'adulto' ? 'active' : ''}`}
                      onClick={() => setRole('adulto')}
                    >
                      <span className="user-icon">👨‍💼</span>
                      <span>Adulto</span>
                    </button>
                    <button
                      type="button"
                      className={`user-type-btn ${formData.role === 'niño' ? 'active' : ''}`}
                      onClick={() => setRole('niño')}
                    >
                      <span className="user-icon">🧒</span>
                      <span>Niño/Adolescente</span>
                    </button>
                  </div>
                </div>

                {/* Campos del formulario */}
                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={(e) => onInputChangeSimple('username', e)}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="username" className="floating-label">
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
                      onChange={(e) => onInputChangeSimple('email', e)}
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
                        onChange={(e) => onInputChangeSimple('password', e)}
                        placeholder=" "
                        required
                        minLength="6"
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
                        onChange={(e) => onInputChangeSimple('confirmPassword', e)}
                        placeholder=" "
                        required
                        minLength="6"
                      />
                      <label htmlFor="confirmPassword" className="floating-label">
                        Confirmar
                      </label>
                      <span className="input-icon">✅</span>
                    </div>
                  </div>
                </div>

                {/* Checkbox de términos */}
                <div className="form-group checkbox-group">
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      id="acceptTerms"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={onCheckboxChange}
                      required
                    />
                    <span className="checkmark"></span>
                    <span className="checkbox-text">
                      Acepto los <a href="/terminos" className="link">Términos de Servicio</a> y la <a href="/privacidad" className="link">Política de Privacidad</a>
                    </span>
                  </label>
                </div>

                {/* Botón de enviar */}
                <button 
                  type="submit" 
                  className="submit-button" 
                  disabled={isLoading}
                >
                  <span className="btn-text">
                    {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
                  </span>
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
};

export default Register;