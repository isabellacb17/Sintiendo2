import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './IndexNino.css';
import AuthService from '../../services/AuthService';

function IndexNino() {
  const [activeCategory, setActiveCategory] = useState('todas');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  // Categorías de actividades
  const categories = [
    { id: 'todas', name: 'Todas las Aventuras', emoji: '🌟' },
    { id: 'expresion', name: 'Expresar Sentimientos', emoji: '😊' },
    { id: 'creatividad', name: 'Creatividad', emoji: '🎨' },
    { id: 'diario', name: 'Mi Diario', emoji: '📖' },
    { id: 'audio', name: 'Grabaciones', emoji: '🎤' }
  ];

  // Actividades principales
  const actividades = [
    {
      id: 1,
      title: "Mundo de Emojis",
      description: "Crea caritas divertidas y expresa lo que sientes",
      emoji: "😊🎭",
      category: "expresion",
      color: "linear-gradient(135deg, #FF6B6B, #4ECDC4)",
      badge: "Más Popular",
      path: "/emojis"
    },
    {
      id: 2,
      title: "Estudio de Arte",
      description: "Pinta tus emociones con colores mágicos",
      emoji: "🎨🌟",
      category: "creatividad",
      color: "linear-gradient(135deg, #FFD93D, #6BCF7F)",
      badge: "Nuevo",
      path: "/drawings"
    },
    {
      id: 3,
      title: "Diario Mágico",
      description: "Escribe tus secretos y sueños más especiales",
      emoji: "📖✨",
      category: "diario",
      color: "linear-gradient(135deg, #A166AB, #5073B8)",
      badge: "Privado",
      path: "/diary"
    },
    {
      id: 4,
      title: "Estudio de Grabación",
      description: "Graba tu voz y crea mensajes divertidos",
      emoji: "🎤💖",
      category: "audio",
      color: "linear-gradient(135deg, #4FACFE, #00F2FE)",
      badge: "Divertido",
      path: "/recordings"
    },
    {
      id: 5,
      title: "Cuentos Emocionales",
      description: "Lee historias sobre sentimientos",
      emoji: "📚🌈",
      category: "expresion",
      color: "linear-gradient(135deg, #FD6E6A, #FFC3A0)",
      badge: "Educativo",
      path: "/cuentos-emociones"
    }
  ];

  const actividadesFiltradas = activeCategory === 'todas' 
    ? actividades 
    : actividades.filter(act => act.category === activeCategory);

  // Función para manejar clic en el avatar
  const handleAvatarClick = (e) => {
    e.stopPropagation();
    setShowProfileMenu(!showProfileMenu);
  };

  // Función para navegar al perfil
  const handleProfileClick = () => {
    navigate('/perfil-nino');
    setShowProfileMenu(false);
  };

  // Función para cerrar sesión
  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  // Cerrar menú al hacer clic fuera - ESTE useEffect SÍ se usa
  useEffect(() => {
    const handleClickOutside = () => {
      setShowProfileMenu(false);
    };

    if (showProfileMenu) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showProfileMenu]);

  // Verificar autenticación al cargar el componente - ESTE useEffect SÍ se usa
  useEffect(() => {
    const token = AuthService.getToken();
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="child-dashboard">
      {/* Header Minimalista */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-emoji">🌟</div>
            <h1 className="logo-text">SINTIENDO</h1>
          </div>
          
          <div className="user-section">
            <div 
              className="user-avatar"
              onClick={handleAvatarClick}
            >
              👦
              {showProfileMenu && (
                <div className="user-menu" onClick={(e) => e.stopPropagation()}>
                  <div className="menu-item profile" onClick={handleProfileClick}>
                    <span className="menu-icon">👤</span>
                    <span className="menu-text">Mi Perfil</span>
                  </div>
                  <Link to="/configuracion" className="menu-item settings">
                    <span className="menu-icon">⚙️</span>
                    <span className="menu-text">Configuraciones</span>
                  </Link>
                  <button className="menu-item logout" onClick={handleLogout}>
                    <span className="menu-icon">🚪</span>
                    <span className="menu-text">Cerrar Sesión</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="dashboard-hero">
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1">😊</div>
            <div className="shape shape-2">🎨</div>
            <div className="shape shape-3">🌟</div>
            <div className="shape shape-4">📖</div>
            <div className="shape shape-5">🎤</div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="welcome-message">
            <div className="greeting-badge">
              <span className="waving-hand">👋</span>
              ¡Hola, Explorador!
            </div>
            <h1 className="hero-title">
              <span className="title-main">Tu Aventura</span>
              <span className="title-accent">Emocional</span>
            </h1>
            <p className="hero-subtitle">
              Elige tu misión favorita y descubre el mundo mágico de tus sentimientos
            </p>
          </div>

          {/* Stats Rápidos */}
          <div className="quick-stats">
            <div className="stat-item">
              <div className="stat-number">5</div>
              <div className="stat-label">Aventuras</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Logros</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">12</div>
              <div className="stat-label">Días seguidos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Navegación por Categorías */}
      <section className="categories-section">
        <div className="categories-container">
          <h2 className="categories-title">Explorar por Categoría</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="category-emoji">{category.emoji}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Actividades */}
      <section className="activities-main">
        <div className="activities-container">
          <div className="activities-header">
            <h2 className="activities-title-white">
              {activeCategory === 'todas' ? 'Todas las Aventuras' : 
               categories.find(cat => cat.id === activeCategory)?.name}
            </h2>
            <div className="activities-count">
              {actividadesFiltradas.length} actividad{actividadesFiltradas.length !== 1 ? 'es' : ''}
            </div>
          </div>

          <div className="activities-grid">
            {actividadesFiltradas.map(actividad => (
              <Link 
                key={actividad.id}
                to={actividad.path}
                className="activity-card"
                style={{ '--card-color': actividad.color }}
              >
                <div className="card-header">
                  <div className="activity-emoji">{actividad.emoji}</div>
                  <div className="activity-badge">{actividad.badge}</div>
                </div>
                
                <div className="card-content">
                  <h3 className="activity-title">{actividad.title}</h3>
                  <p className="activity-description">{actividad.description}</p>
                </div>

                <div className="card-footer">
                  <div className="activity-meta">
                    <span className="time-estimate">⏱️ 5-10 min</span>
                    <span className="difficulty">⭐ Fácil</span>
                  </div>
                  <div className="action-arrow">→</div>
                </div>

                <div className="card-hover-effect"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Logros Rápidos */}
      <section className="achievements-preview">
        <div className="achievements-container">
          <div className="achievements-header">
            <h2>Tus Logros</h2>
            <Link to="/logros" className="view-all-btn">Ver todos →</Link>
          </div>
          
          <div className="achievements-grid">
            <div className="achievement-mini unlocked">
              <div className="achievement-icon">🎨</div>
              <div className="achievement-info">
                <h4>Artista Junior</h4>
                <p>5 dibujos completados</p>
              </div>
            </div>
            
            <div className="achievement-mini unlocked">
              <div className="achievement-icon">📝</div>
              <div className="achievement-info">
                <h4>Escritor Mágico</h4>
                <p>7 entradas en diario</p>
              </div>
            </div>
            
            <div className="achievement-mini progress">
              <div className="achievement-icon">🎤</div>
              <div className="achievement-info">
                <h4>Locutor Estrella</h4>
                <p>3/5 grabaciones</p>
                <div className="mini-progress">
                  <div className="mini-progress-bar" style={{width: '60%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🌟 SINTIENDO</div>
            <p>Explorando emociones, creciendo juntos</p>
          </div>
          
          <div className="footer-links">
            <Link to="/ayuda">💬 Ayuda</Link>
            <Link to="/familia">👨‍👩‍👧‍👦 Familia</Link>
            <Link to="/privacidad">🔒 Privacidad</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default IndexNino;