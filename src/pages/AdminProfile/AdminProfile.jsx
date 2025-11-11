import React, { useState } from 'react';
import './AdminProfile.css';

const AdminProfile = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Dra. Elena Rodríguez',
    email: 'e.rodriguez@psicocare.com',
    phone: '+34 612 345 679',
    specialty: 'Psicología Infantil y Adolescente',
    license: 'PS-67890-MAD',
    experience: '10 años',
    bio: 'Especialista en terapia infantil y desarrollo emocional. Me apasiona ayudar a los niños y adolescentes a desarrollar herramientas emocionales para una vida plena. Enfoque en terapia cognitivo-conductual y juego terapéutico.',
    location: 'Madrid, España',
    consultation: 'Centro de Psicología Infantil Madrid',
    approaches: 'Terapia Cognitivo-Conductual, Terapia de Juego, EMDR, Mindfulness Infantil, Terapia Familiar Sistémica'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    console.log('Datos guardados:', formData);
  };

  const stats = [
    { label: 'Pacientes Activos', value: '32', icon: '👥', color: '#8B5CF6' },
    { label: 'Sesiones Semanales', value: '25', icon: '📊', color: '#4ECDC4' },
    { label: 'Años Experiencia', value: '10', icon: '⭐', color: '#FFBE0B' },
    { label: 'Evaluaciones Realizadas', value: '284', icon: '📝', color: '#45B7D1' }
  ];

  const achievements = [
    {
      icon: '🎓',
      title: 'Máster en Psicología Clínica Infantil',
      description: 'Universidad Complutense de Madrid - 2016'
    },
    {
      icon: '⭐',
      title: 'Certificación en Terapia EMDR',
      description: 'Asociación EMDR España - 2019'
    },
    {
      icon: '📚',
      title: 'Especialista en Terapia de Juego',
      description: 'Instituto de Terapia de Juego - 2018'
    }
  ];

  const specializations = [
    {
      icon: '🧒',
      title: 'Ansiedad Infantil',
      description: 'Tratamiento de ansiedad por separación, fobias y ansiedad generalizada'
    },
    {
      icon: '🎭',
      title: 'Regulación Emocional',
      description: 'Manejo de emociones intensas y control de impulsos'
    },
    {
      icon: '🤝',
      title: 'Habilidades Sociales',
      description: 'Desarrollo de competencias sociales y comunicación'
    },
    {
      icon: '📖',
      title: 'Dificultades de Aprendizaje',
      description: 'Apoyo psicológico en TDAH y dislexia'
    }
  ];

  return (
    <div className="admin-profile">
      {/* Fondo decorativo sutil */}
      <div className="profile-background">
        <div className="floating-shapes">
          <div className="shape shape-1">🧠</div>
          <div className="shape shape-2">💭</div>
          <div className="shape shape-3">🌟</div>
        </div>
      </div>

      <div className="profile-container">
        {/* Header */}
        <div className="profile-header">
          <div className="header-content">
            <h1>Mi Perfil Profesional</h1>
            <p>Gestiona tu información personal y profesional</p>
            <div className="header-ornament"></div>
          </div>
        </div>

        <div className="profile-content">
          {/* Sidebar */}
          <div className="profile-sidebar">
            <div className="sidebar-content">
              <div className="profile-avatar-section">
                <div className="avatar-container">
                  <img 
                    src="https://images.pexels.com/photos/17984670/pexels-photo-17984670.jpeg" 
                    alt="Dra. Elena Rodríguez"
                    className="profile-avatar-img"
                  />
                  <div className="avatar-status"></div>
                  <div className="avatar-glow"></div>
                </div>
                <div className="profile-info">
                  <h2>{formData.fullName}</h2>
                  <p className="specialty">{formData.specialty}</p>
                  <p className="location">📍 {formData.location}</p>
                </div>
              </div>

              {/* Stats Mejorados */}
              <div className="profile-stats">
                <h3 className="stats-title">Métricas Profesionales</h3>
                <div className="stats-grid">
                  {stats.map((stat, index) => (
                    <div 
                      key={index} 
                      className="stat-card"
                      style={{ '--card-color': stat.color }}
                    >
                      <div className="stat-header">
                        <div className="stat-icon" style={{ backgroundColor: `${stat.color}20` }}>
                          {stat.icon}
                        </div>
                        <div className="stat-content">
                          <div className="stat-value" style={{ color: stat.color }}>
                            {stat.value}
                          </div>
                          <div className="stat-label">{stat.label}</div>
                        </div>
                      </div>
                      <div className="stat-glow"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <nav className="profile-nav">
                <button 
                  className={`nav-item ${activeTab === 'personal' ? 'active' : ''}`}
                  onClick={() => setActiveTab('personal')}
                >
                  <span className="nav-icon">👤</span>
                  <span className="nav-text">Información Personal</span>
                  <div className="nav-indicator"></div>
                </button>
                <button 
                  className={`nav-item ${activeTab === 'professional' ? 'active' : ''}`}
                  onClick={() => setActiveTab('professional')}
                >
                  <span className="nav-icon">💼</span>
                  <span className="nav-text">Datos Profesionales</span>
                  <div className="nav-indicator"></div>
                </button>
                <button 
                  className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
                  onClick={() => setActiveTab('security')}
                >
                  <span className="nav-icon">🔒</span>
                  <span className="nav-text">Seguridad</span>
                  <div className="nav-indicator"></div>
                </button>
                <button 
                  className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
                  onClick={() => setActiveTab('preferences')}
                >
                  <span className="nav-icon">⚙️</span>
                  <span className="nav-text">Preferencias</span>
                  <div className="nav-indicator"></div>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="profile-main">
            <div className="main-header">
              <div className="header-title">
                <h2>
                  {activeTab === 'personal' && '👤 Información Personal'}
                  {activeTab === 'professional' && '💼 Datos Profesionales'}
                  {activeTab === 'security' && '🔒 Configuración de Seguridad'}
                  {activeTab === 'preferences' && '⚙️ Preferencias'}
                </h2>
                <p className="header-subtitle">
                  {activeTab === 'personal' && 'Actualiza tu información personal y de contacto'}
                  {activeTab === 'professional' && 'Gestiona tus credenciales profesionales'}
                  {activeTab === 'security' && 'Configura la seguridad de tu cuenta'}
                  {activeTab === 'preferences' && 'Personaliza tu experiencia'}
                </p>
              </div>
              <button 
                className={`edit-btn ${isEditing ? 'editing' : ''}`}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? (
                  <>
                    <span className="btn-icon">✕</span>
                    Cancelar
                  </>
                ) : (
                  <>
                    <span className="btn-icon">✏️</span>
                    Editar Perfil
                  </>
                )}
              </button>
            </div>

            <form className="profile-form" onSubmit={handleSave}>
              {activeTab === 'personal' && (
                <div className="form-section">
                  <div className="section-decorator">
                    <div className="decorator-line"></div>
                    <div className="decorator-dot"></div>
                  </div>
                  
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">👤</span>
                        Nombre Completo
                      </label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">📧</span>
                        Email
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">📱</span>
                        Teléfono
                      </label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">📍</span>
                        Ubicación
                      </label>
                      <input 
                        type="text" 
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label">
                      <span className="label-icon">📝</span>
                      Biografía Profesional
                    </label>
                    <textarea 
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      className="form-textarea"
                      disabled={!isEditing}
                      rows="4"
                      placeholder="Comparte tu experiencia y especialidades..."
                    />
                  </div>
                </div>
              )}

              {activeTab === 'professional' && (
                <div className="form-section">
                  <div className="section-decorator">
                    <div className="decorator-line"></div>
                    <div className="decorator-dot"></div>
                  </div>
                  
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">🎓</span>
                        Especialidad
                      </label>
                      <input 
                        type="text" 
                        name="specialty"
                        value={formData.specialty}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">📄</span>
                        Nº Colegiado
                      </label>
                      <input 
                        type="text" 
                        name="license"
                        value={formData.license}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">⏳</span>
                        Experiencia
                      </label>
                      <input 
                        type="text" 
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        <span className="label-icon">🏢</span>
                        Consulta
                      </label>
                      <input 
                        type="text" 
                        name="consultation"
                        value={formData.consultation}
                        onChange={handleInputChange}
                        className="form-input"
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label">
                      <span className="label-icon">🔬</span>
                      Enfoques Terapéuticos
                    </label>
                    <textarea 
                      name="approaches"
                      value={formData.approaches}
                      onChange={handleInputChange}
                      className="form-textarea"
                      disabled={!isEditing}
                      rows="3"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="form-section">
                  <div className="section-decorator">
                    <div className="decorator-line"></div>
                    <div className="decorator-dot"></div>
                  </div>
                  
                  <div className="security-info">
                    <div className="security-card">
                      <div className="security-icon">🔐</div>
                      <div className="security-content">
                        <h4>Contraseña</h4>
                        <p>Última actualización: hace 3 meses</p>
                        <button className="security-btn">Cambiar Contraseña</button>
                      </div>
                    </div>
                    
                    <div className="security-card">
                      <div className="security-icon">📧</div>
                      <div className="security-content">
                        <h4>Verificación en Dos Pasos</h4>
                        <p>Protección adicional para tu cuenta</p>
                        <button className="security-btn">Activar 2FA</button>
                      </div>
                    </div>
                    
                    <div className="security-card">
                      <div className="security-icon">📱</div>
                      <div className="security-content">
                        <h4>Dispositivos Conectados</h4>
                        <p>2 dispositivos activos</p>
                        <button className="security-btn">Gestionar</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div className="form-section">
                  <div className="section-decorator">
                    <div className="decorator-line"></div>
                    <div className="decorator-dot"></div>
                  </div>
                  
                  <div className="preferences-grid">
                    <div className="preference-group">
                      <label className="preference-label">
                        <span className="preference-icon">🔔</span>
                        Notificaciones
                      </label>
                      <div className="preference-options">
                        <label className="preference-option">
                          <input type="checkbox" defaultChecked />
                          <span className="checkmark"></span>
                          Recordatorios de sesiones
                        </label>
                        <label className="preference-option">
                          <input type="checkbox" defaultChecked />
                          <span className="checkmark"></span>
                          Nuevos mensajes
                        </label>
                        <label className="preference-option">
                          <input type="checkbox" />
                          <span className="checkmark"></span>
                          Actualizaciones del sistema
                        </label>
                      </div>
                    </div>
                    
                    <div className="preference-group">
                      <label className="preference-label">
                        <span className="preference-icon">🎨</span>
                        Tema de la aplicación
                      </label>
                      <div className="theme-options">
                        <button className="theme-option active">Claro</button>
                        <button className="theme-option">Oscuro</button>
                        <button className="theme-option">Automático</button>
                      </div>
                    </div>
                    
                    <div className="preference-group">
                      <label className="preference-label">
                        <span className="preference-icon">🌐</span>
                        Idioma
                      </label>
                      <select className="language-select">
                        <option>Español</option>
                        <option>English</option>
                        <option>Français</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {isEditing && (
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn-secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    <span className="btn-icon">↶</span>
                    Descartar
                  </button>
                  <button type="submit" className="btn-primary">
                    <span className="btn-icon">💾</span>
                    Guardar Cambios
                  </button>
                </div>
              )}
            </form>

            {!isEditing && activeTab === 'personal' && (
              <div className="profile-achievements">
                <div className="achievements-header">
                  <h3>🏆 Logros Profesionales</h3>
                  <div className="achievements-ornament"></div>
                </div>
                <div className="achievements-grid">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="achievement-card">
                      <div className="achievement-icon">{achievement.icon}</div>
                      <div className="achievement-content">
                        <h4>{achievement.title}</h4>
                        <p>{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!isEditing && activeTab === 'professional' && (
              <div className="profile-specializations">
                <div className="specializations-header">
                  <h3>🎯 Especializaciones</h3>
                  <div className="specializations-ornament"></div>
                </div>
                <div className="specializations-grid">
                  {specializations.map((specialization, index) => (
                    <div key={index} className="specialization-card">
                      <div className="specialization-icon">{specialization.icon}</div>
                      <div className="specialization-content">
                        <h4>{specialization.title}</h4>
                        <p>{specialization.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;