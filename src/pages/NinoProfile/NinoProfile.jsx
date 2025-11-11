import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NinoProfile.css';

const NinoProfile = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  
  const [profileData, setProfileData] = useState({
    name: currentUser.username || 'Pequeño Explorador',
    age: '8 años',
    mood: '😊 Feliz',
    favoriteColor: '#8B5CF6',
    favoriteActivity: 'Dibujar y Pintar',
    memberSince: 'Enero 2024',
    level: 'Explorador Nivel 5'
  });

  const [stats] = useState({
    activitiesCompleted: 24,
    streakDays: 12,
    achievements: 8,
    drawingsCreated: 15,
    journalEntries: 9,
    audioRecordings: 6
  });

  const [achievements] = useState([
    { id: 1, name: 'Artista Junior', icon: '🎨', description: 'Completó 10 dibujos', unlocked: true },
    { id: 2, name: 'Escritor Creativo', icon: '✍️', description: '5 entradas en diario', unlocked: true },
    { id: 3, name: 'Locutor Estrella', icon: '🎤', description: '3 grabaciones de audio', unlocked: true },
    { id: 4, name: 'Explorador Valiente', icon: '🌟', description: '7 días consecutivos', unlocked: true },
    { id: 5, name: 'Maestro de Emociones', icon: '😊', description: 'Reconoció 10 emociones', unlocked: false },
    { id: 6, name: 'Super Amigo', icon: '🤝', description: 'Compartió 5 creaciones', unlocked: false }
  ]);

  const handleBackToDashboard = () => {
    navigate('/index-nino');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="nino-profile-container">
      {/* Fondo decorativo */}
      <div className="background-art">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
        <div className="floating-emoji emoji-1">🎨</div>
        <div className="floating-emoji emoji-2">📖</div>
        <div className="floating-emoji emoji-3">🌟</div>
      </div>

      {/* Header Elegante */}
      <header className="profile-header">
        <div className="header-content">
          <button className="back-btn" onClick={handleBackToDashboard}>
            <span className="back-arrow">←</span>
            <span className="back-text">Volver</span>
          </button>
          
          <h1 className="main-title">Mi Mundo Emocional</h1>
          
          <button className="logout-btn" onClick={handleLogout}>
            <span className="logout-icon">🚪</span>
            <span className="logout-text">Salir</span>
          </button>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="profile-main">
        <div className="profile-layout">
          {/* Columna Izquierda - Información Personal */}
          <div className="left-column">
            {/* Tarjeta de Perfil */}
            <div className="profile-card">
              <div className="profile-header-card">
                <div className="avatar-section">
                  <div className="avatar-frame">
                    <img 
                      src="https://images.pexels.com/photos/20881511/pexels-photo-20881511.jpeg" 
                      alt="Avatar del niño" 
                      className="profile-avatar"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="avatar-fallback">👦</div>
                  </div>
                  <div className="profile-badge">
                    <span className="badge-icon">🌟</span>
                    {profileData.level}
                  </div>
                </div>
                
                <div className="profile-info">
                  <h1 className="profile-name">{profileData.name}</h1>
                  <p className="profile-email">{currentUser.email}</p>
                  <div className="member-since">
                    <span className="member-icon">📅</span>
                    Miembro desde {profileData.memberSince}
                  </div>
                </div>
              </div>

              {/* Información Detallada */}
              <div className="detailed-info">
                <div className="info-item">
                  <div className="info-icon">🎂</div>
                  <div className="info-content">
                    <span className="info-label">Edad</span>
                    <span className="info-value">{profileData.age}</span>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">😊</div>
                  <div className="info-content">
                    <span className="info-label">Estado de Ánimo</span>
                    <span className="info-value">{profileData.mood}</span>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">🎨</div>
                  <div className="info-content">
                    <span className="info-label">Color Favorito</span>
                    <div className="color-display">
                      <div 
                        className="color-sample" 
                        style={{ backgroundColor: profileData.favoriteColor }}
                      ></div>
                      <span className="color-name">{profileData.favoriteColor}</span>
                    </div>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">⭐</div>
                  <div className="info-content">
                    <span className="info-label">Actividad Favorita</span>
                    <span className="info-value">{profileData.favoriteActivity}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de Estadísticas Rápidas */}
            <div className="stats-card">
              <h2 className="card-title">Mi Progreso</h2>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-data">
                    <div className="stat-number">{stats.activitiesCompleted}</div>
                    <div className="stat-label">Actividades</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">🔥</div>
                  <div className="stat-data">
                    <div className="stat-number">{stats.streakDays}</div>
                    <div className="stat-label">Días seguidos</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">🏆</div>
                  <div className="stat-data">
                    <div className="stat-number">{stats.achievements}</div>
                    <div className="stat-label">Logros</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Logros y Actividades */}
          <div className="right-column">
            {/* Tarjeta de Logros */}
            <div className="achievements-card">
              <div className="card-header">
                <h2 className="card-title">Mis Logros</h2>
                <div className="achievements-count">
                  {achievements.filter(a => a.unlocked).length}/{achievements.length}
                </div>
              </div>
              
              <div className="achievements-grid">
                {achievements.map(achievement => (
                  <div 
                    key={achievement.id} 
                    className={`achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                  >
                    <div className="achievement-icon">
                      {achievement.icon}
                    </div>
                    <div className="achievement-info">
                      <h4 className="achievement-name">{achievement.name}</h4>
                      <p className="achievement-desc">{achievement.description}</p>
                    </div>
                    <div className="achievement-status">
                      {achievement.unlocked ? '✅' : '🔒'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tarjeta de Actividades Recientes */}
            <div className="activities-card">
              <h2 className="card-title">Mis Creaciones</h2>
              <div className="creations-grid">
                <div className="creation-item">
                  <div className="creation-icon">🎨</div>
                  <div className="creation-info">
                    <h4>Dibujos Mágicos</h4>
                    <p>{stats.drawingsCreated} creaciones</p>
                  </div>
                  <div className="creation-badge">+{stats.drawingsCreated}</div>
                </div>
                
                <div className="creation-item">
                  <div className="creation-icon">📖</div>
                  <div className="creation-info">
                    <h4>Diario del Corazón</h4>
                    <p>{stats.journalEntries} entradas</p>
                  </div>
                  <div className="creation-badge">+{stats.journalEntries}</div>
                </div>
                
                <div className="creation-item">
                  <div className="creation-icon">🎤</div>
                  <div className="creation-info">
                    <h4>Audios Emocionales</h4>
                    <p>{stats.audioRecordings} grabaciones</p>
                  </div>
                  <div className="creation-badge">+{stats.audioRecordings}</div>
                </div>
              </div>
            </div>

            {/* Tarjeta de Insignias Especiales */}
            <div className="badges-card">
              <h2 className="card-title">Insignias Especiales</h2>
              <div className="special-badges">
                <div className="special-badge gold">
                  <span className="badge-icon">👑</span>
                  <span className="badge-name">Rey de la Creatividad</span>
                </div>
                <div className="special-badge silver">
                  <span className="badge-icon">⚡</span>
                  <span className="badge-name">Rayo de Alegría</span>
                </div>
                <div className="special-badge bronze">
                  <span className="badge-icon">💎</span>
                  <span className="badge-name">Explorador Valiente</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Decorativo */}
      <footer className="profile-footer">
        <div className="footer-content">
          <p>✨ Sigue explorando tu mundo emocional ✨</p>
          <div className="footer-emojis">
            <span>😊</span>
            <span>🎨</span>
            <span>🌟</span>
            <span>📖</span>
            <span>🎤</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NinoProfile;