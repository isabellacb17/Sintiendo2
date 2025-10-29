import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminProfile.css';
import AuthService from '../../services/AuthService';

const AdminProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    profesion: '',
    email: '',
    telefono: '',
    biografia: ''
  });
  const [avatarImage, setAvatarImage] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const fileInputRef = useRef(null);

  // Cargar datos del usuario al montar el componente
  useEffect(() => {
    const user = AuthService.getUser();
    
    if (!user) {
      // Si no hay usuario, redirigir al login
      navigate('/login');
      return;
    }

    // Cargar datos del usuario en el estado
    setFormData({
      nombre: user.username || user.nombre || 'Usuario',
      profesion: user.profesion || 'psicologa',
      email: user.email || '',
      telefono: user.telefono || '',
      biografia: user.biografia || 'Profesional especializado en el desarrollo emocional infantil.'
    });

    // Si el usuario tiene avatar, cargarlo
    if (user.avatar) {
      setAvatarImage(user.avatar);
    }
  }, [navigate]);

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancelar edición - restaurar valores actuales del usuario
      const user = AuthService.getUser();
      setFormData({
        nombre: user.username || user.nombre || 'Usuario',
        profesion: user.profesion || 'psicologa',
        email: user.email || '',
        telefono: user.telefono || '',
        biografia: user.biografia || 'Profesional especializado en el desarrollo emocional infantil.'
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = async () => {
    try {
      // Aquí deberías hacer una llamada a tu API para actualizar el perfil
      // Por ahora, actualizamos solo en el frontend
      
      const user = AuthService.getUser();
      const updatedUser = {
        ...user,
        username: formData.nombre,
        nombre: formData.nombre,
        profesion: formData.profesion,
        email: formData.email,
        telefono: formData.telefono,
        biografia: formData.biografia
      };
      
      // Actualizar en sessionStorage
      AuthService.setUser(updatedUser);
      
      setNotification({ show: true, message: '¡Cambios guardados exitosamente!' });
      setTimeout(() => setNotification({ show: false, message: '' }), 3000);
      setIsEditing(false);
      
    } catch (error) {
      setNotification({ show: true, message: 'Error al guardar los cambios' });
      setTimeout(() => setNotification({ show: false, message: '' }), 3000);
    }
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecciona un archivo de imagen válido.');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen es demasiado grande. Por favor, selecciona una imagen menor a 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const newAvatar = e.target.result;
        setAvatarImage(newAvatar);
        
        // Actualizar avatar en el usuario
        const user = AuthService.getUser();
        const updatedUser = { ...user, avatar: newAvatar };
        AuthService.setUser(updatedUser);
        
        setNotification({ show: true, message: '¡Avatar actualizado exitosamente!' });
        setTimeout(() => setNotification({ show: false, message: '' }), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionClick = (option) => {
    switch(option) {
      case 'Estadísticas':
        navigate('/stats');
        break;
      case 'Informes':
        navigate('/reports');
        break;
      case 'Perfiles de Niños':
        navigate('/profilen');
        break;
      case 'Configuración':
        alert(`Has seleccionado: ${option}`);
        break;
      default:
        alert(`Has seleccionado: ${option}`);
    }
  };

  const handleLogout = () => {
    AuthService.removeToken();
    AuthService.removeUser();
    navigate('/login');
  };

  // Obtener datos actuales del usuario para mostrar información dinámica
  const user = AuthService.getUser();
  const userRole = user?.role || 'adulto';
  const userName = formData.nombre || user?.username || 'Usuario';

  return (
    <div className="admin-profile-container">
      {/* Bolitas flotantes */}
      <div className="floating-bubbles">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      {/* Header */}
      <header className="admin-header">
        <div className="logo-text">SINTIENDO</div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: 'white', fontSize: '0.9rem' }}>
            Hola, {userName}
          </span>
          <button 
            className="btn-dashboard"
            onClick={handleLogout}
            style={{ 
              background: 'rgba(255, 255, 255, 0.2)',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="admin-content">
        <div className="admin-card">
          {/* Columna izquierda - Perfil */}
          <div className="profile-column">
            <div className="profile-header">
              <div className="avatar-container">
                <div className="avatar-wrapper">
                  {avatarImage ? (
                    <img src={avatarImage} alt="Avatar" className="avatar-image" style={{ display: 'block' }} />
                  ) : (
                    <div className="avatar-icon">
                      {userRole === 'adulto' ? '👩‍⚕️' : '👨‍⚕️'}
                    </div>
                  )}
                </div>
                <div 
                  className="avatar-upload" 
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span>📷</span>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleAvatarChange}
                    className="avatar-upload-input" 
                    accept="image/*" 
                  />
                </div>
              </div>
              <h1 className="admin-name">{userName}</h1>
              <p className="admin-profession">
                {formData.profesion === 'psicologa' ? 'Psicóloga Infantil' : 
                 formData.profesion === 'psicologo' ? 'Psicólogo Infantil' :
                 formData.profesion === 'terapeuta' ? 'Terapeuta' : 
                 formData.profesion === 'educador' ? 'Educador' : 'Profesional'}
              </p>
              <div className="status-badge">
                <div className="status-dot"></div>
                En línea
              </div>
            </div>

            {/* Estadísticas de niños */}
            <div className="children-stats">
              <h3 className="section-title">Mis Niños</h3>
              <div className="total-children">
                <div className="children-icon">👦👧</div>
                <div className="children-number">0</div>
                <div className="children-label">Niños activos</div>
              </div>
            </div>

            {/* Actividades generales */}
            <div className="activity-stats">
              <h3 className="section-title">Actividad General</h3>
              <div className="activity-grid">
                <div className="activity-item">
                  <div className="activity-icon">📊</div>
                  <div className="activity-number">0</div>
                  <div className="activity-label">Sesiones este mes</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-number">0%</div>
                  <div className="activity-label">Progreso promedio</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📋</div>
                  <div className="activity-number">0</div>
                  <div className="activity-label">Informes pendientes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Edición y opciones */}
          <div className="edit-column">
            <div className="edit-header">
              <h2>Mi Perfil Profesional</h2>
              <button 
                className="edit-toggle-btn" 
                onClick={handleEditToggle}
                style={{
                  background: isEditing ? '#ff6b6b' : 'transparent',
                  borderColor: isEditing ? '#ff6b6b' : 'var(--primary-purple)',
                  color: isEditing ? 'white' : 'var(--primary-purple)'
                }}
              >
                {isEditing ? 'Cancelar' : 'Editar Perfil'}
              </button>
            </div>

            <div className="profile-form">
              {/* Información personal */}
              <div className="form-section">
                <div className="form-group">
                  <label className="form-label" htmlFor="nombre">Nombre Completo</label>
                  <input 
                    type="text" 
                    id="nombre" 
                    className="form-input" 
                    value={formData.nombre}
                    onChange={(e) => handleInputChange('nombre', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profesion">Profesión</label>
                  <select 
                    id="profesion" 
                    className="form-select" 
                    value={formData.profesion}
                    onChange={(e) => handleInputChange('profesion', e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="psicologa">Psicóloga</option>
                    <option value="psicologo">Psicólogo</option>
                    <option value="terapeuta">Terapeuta</option>
                    <option value="educador">Educador</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="form-input" 
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="telefono">Teléfono</label>
                  <input 
                    type="tel" 
                    id="telefono" 
                    className="form-input" 
                    value={formData.telefono}
                    onChange={(e) => handleInputChange('telefono', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              {/* Biografía */}
              <div className="biografia-container">
                <h3 className="form-label">Biografía Profesional</h3>
                <div className="biografia-content">
                  {isEditing ? (
                    <textarea 
                      className="form-textarea"
                      value={formData.biografia}
                      onChange={(e) => handleInputChange('biografia', e.target.value)}
                      placeholder="Describe tu experiencia profesional..."
                    />
                  ) : (
                    <>
                      <div className={`biografia-text ${isExpanded ? 'expanded' : ''}`}>
                        {formData.biografia}
                      </div>
                      {formData.biografia.length > 150 && (
                        <button 
                          type="button" 
                          className="read-more-btn" 
                          onClick={() => setIsExpanded(!isExpanded)}
                        >
                          <span>{isExpanded ? 'Leer menos' : 'Leer más'}</span>
                          <span>{isExpanded ? '▲' : '▼'}</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Botones de acción */}
              {isEditing && (
                <div className="save-actions">
                  <button type="button" className="save-btn" onClick={handleSave}>
                    💾 Guardar Cambios
                  </button>
                </div>
              )}
            </div>

            {/* Opciones del administrador */}
            <div className="admin-options">
              {['Estadísticas', 'Informes', 'Perfiles de Niños', 'Configuración'].map((option, index) => (
                <div 
                  key={option}
                  className="option-card"
                  onClick={() => handleOptionClick(option)}
                >
                  <div className="option-icon">
                    {['📊', '📋', '👦👧', '⚙️'][index]}
                  </div>
                  <div className="option-title">{option}</div>
                  <div className="option-desc">
                    {[
                      'Ver estadísticas emocionales de los niños',
                      'Generar y gestionar informes psicológicos',
                      'Administrar perfiles de los niños',
                      'Ajustes del sistema'
                    ][index]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Notificación */}
      {notification.show && (
        <div className="notification show">
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default AdminProfile;