import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './IndexNino.css';

const ChildDashboard = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [actividades, setActividades] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [showInteractiveGuide, setShowInteractiveGuide] = useState(false);
  const [highlightStyle, setHighlightStyle] = useState({ display: 'none' });
  const navigate = useNavigate();

  // Referencias para los elementos
  const profileRef = useRef(null);
  const categoriesRef = useRef(null);
  const activitiesRef = useRef(null);
  const achievementsRef = useRef(null);
  const welcomeRef = useRef(null);
  const statsRef = useRef(null);
  const footerRef = useRef(null);

  const categories = [
    { id: 'all', name: 'Todas', emoji: '🌟', color: '#8B5CF6' },
    { id: 'art', name: 'Arte', emoji: '🎨', color: '#FF6B6B' },
    { id: 'writing', name: 'Escritura', emoji: '✍️', color: '#4ECDC4' },
    { id: 'music', name: 'Música', emoji: '🎵', color: '#45B7D1' },
    { id: 'games', name: 'Juegos', emoji: '🎮', color: '#FFBE0B' },
    { id: 'nature', name: 'Naturaleza', emoji: '🌱', color: '#96CEB4' }
  ];

  // GUÍA INTERACTIVA SIMPLIFICADA
  const interactiveSteps = [
    {
      id: 1,
      title: "¡Bienvenido Explorador de Emociones! 🌈",
      description: "¡Hola! Soy tu guía mágica. Te voy a mostrar todos los tesoros emocionales que tenemos para ti. ¿Listo para comenzar esta aventura?",
      target: "welcome",
      position: "center",
      emoji: "👋",
      ref: welcomeRef
    },
    {
      id: 2,
      title: "Tu Amigo Mágico 👦",
      description: "Este es tu avatar mágico. Tócalo para ver tus opciones especiales: cambiar tu look mágico o descansar de la aventura.",
      target: "profile",
      position: "top-right",
      emoji: "🎭",
      ref: profileRef
    },
    {
      id: 3,
      title: "El Mapa de Aventuras 🗺️",
      description: "¡Elige tu camino mágico! Tenemos rutas de arte, escritura, música, juegos y naturaleza. Cada camino tiene sorpresas diferentes.",
      target: "categories",
      position: "top",
      emoji: "🎯",
      ref: categoriesRef
    },
    {
      id: 4,
      title: "El Baúl de Tesoros Emocionales 🎁",
      description: "Aquí encontrarás todas las misiones mágicas. Cada carta es una aventura emocional diferente. ¡Tócalas para descubrir sus secretos!",
      target: "activities",
      position: "center",
      emoji: "📦",
      ref: activitiesRef
    }
  ];

  const sampleActivities = [
    {
      id: 1,
      title: 'Arte con Emociones',
      description: 'Dibuja y pinta lo que sientes en este momento',
      emoji: '🎨',
      badge: 'Arte',
      color: '#FF6B6B',
      time_estimate: '10-15 min',
      difficulty: 'Fácil',
      category: 'art',
      path: '/actividad/dibujo'
    },
    {
      id: 2,
      title: 'Diario de Sentimientos',
      description: 'Escribe sobre tu día y descubre tus emociones',
      emoji: '📖',
      badge: 'Escritura',
      color: '#4ECDC4',
      time_estimate: '5-10 min',
      difficulty: 'Fácil',
      category: 'writing',
      path: '/actividad/diario'
    },
    {
      id: 3,
      title: 'Expresa tus Sentimientos',
      description: 'Graba un audio contando cómo te sientes',
      emoji: '🎤',
      badge: 'Expresión',
      color: '#45B7D1',
      time_estimate: '5-10 min',
      difficulty: 'Fácil',
      category: 'music',
      path: '/actividad/canto'
    },
    {
      id: 4,
      title: 'Juego de Memoria Emocional',
      description: 'Encuentra parejas de emociones iguales',
      emoji: '🧠',
      badge: 'Juegos',
      color: '#FFBE0B',
      time_estimate: '10-15 min',
      difficulty: 'Medio',
      category: 'games',
      path: '/actividad/memoria'
    },
    
    {
      id: 5,
      title: 'Identifica tus Emociones',
      description: 'Aprende a reconocer y nombrar lo que sientes',
      emoji: '😊',
      badge: 'Emociones',
      color: '#8B5CF6',
      time_estimate: '8-12 min',
      difficulty: 'Fácil',
      category: 'art',
      path: '/actividad/emociones'
    }
  ];

  // Verificar si es la primera vez después del login
  useEffect(() => {
    const hasSeenGuide = localStorage.getItem('hasSeenInteractiveGuide');
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (!hasSeenGuide && currentUser.isLoggedIn) {
      setTimeout(() => {
        setShowInteractiveGuide(true);
      }, 1000);
      localStorage.setItem('hasSeenInteractiveGuide', 'true');
    }
  }, []);

  const getCurrentStep = () => {
    return interactiveSteps[currentStep];
  };

  const getTooltipPosition = () => {
    const step = getCurrentStep();
    if (!step.ref.current) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };

    const rect = step.ref.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    
    switch (step.position) {
      case 'top-right':
        return {
          top: `${rect.top + scrollTop + rect.height + 20}px`,
          left: `${rect.left + scrollLeft + rect.width - 200}px`,
          position: 'absolute'
        };
      case 'top':
        return {
          top: `${rect.top + scrollTop + rect.height + 20}px`,
          left: `${rect.left + scrollLeft + rect.width / 2 - 200}px`,
          position: 'absolute'
        };
      case 'bottom':
        return {
          top: `${rect.top + scrollTop - 300}px`,
          left: `${rect.left + scrollLeft + rect.width / 2 - 200}px`,
          position: 'absolute'
        };
      case 'center':
      default:
        return {
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          position: 'fixed'
        };
    }
  };

  const updateHighlightPosition = () => {
    if (showInteractiveGuide && getCurrentStep().ref.current) {
      const rect = getCurrentStep().ref.current.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      
      setHighlightStyle({
        display: 'block',
        top: `${rect.top + scrollTop}px`,
        left: `${rect.left + scrollLeft}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        position: 'absolute',
        borderRadius: '15px'
      });
    }
  };

  const skipGuide = () => {
    setShowInteractiveGuide(false);
    setHighlightStyle({ display: 'none' });
  };

  const nextStep = () => {
    if (currentStep < interactiveSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      skipGuide();
    }
  };

  // Efecto para actualizar posiciones cuando cambia el paso o se hace scroll
  useEffect(() => {
    if (showInteractiveGuide) {
      updateHighlightPosition();
      
      const handleScroll = () => {
        if (showInteractiveGuide) {
          updateHighlightPosition();
        }
      };

      const handleResize = () => {
        if (showInteractiveGuide) {
          updateHighlightPosition();
        }
      };

      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [currentStep, showInteractiveGuide]);

  // Efecto para scroll al elemento actual de la guía
  useEffect(() => {
    if (showInteractiveGuide && getCurrentStep().ref.current) {
      const element = getCurrentStep().ref.current;
      const elementRect = element.getBoundingClientRect();
      const absoluteElementTop = elementRect.top + window.pageYOffset;
      const middle = absoluteElementTop - (window.innerHeight / 2) + (elementRect.height / 2);
      
      window.scrollTo({
        top: middle,
        behavior: 'smooth'
      });
    }
  }, [currentStep, showInteractiveGuide]);

  const toggleProfileMenu = () => {
    setShowProfileMenu(prev => !prev);
  };

  const handleProfile = () => {
    navigate('/nino-profile');
    setShowProfileMenu(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('hasSeenInteractiveGuide');
    navigate('/login');
  };

  const onCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const getActivitiesTitle = () => {
    const category = categories.find(cat => cat.id === activeCategory);
    return activeCategory === 'all' ? 'Todas las Aventuras' : `Aventuras de ${category.name}`;
  };

  const getCardStyle = (color) => ({
    '--card-color': color,
    '--card-hover': `${color}40`
  });

  const actividadesFiltradas = activeCategory === 'all' 
    ? sampleActivities 
    : sampleActivities.filter(act => act.category === activeCategory);

  const handleActivityClick = (path) => {
    navigate(path);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setActividades(sampleActivities);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="child-dashboard">
      {/* Guía Interactiva Overlay - MEJORADO */}
      {showInteractiveGuide && (
        <div className="interactive-guide-overlay">
          <div 
            className="guide-highlight-element"
            style={highlightStyle}
          >
            <div className="pulse-ring"></div>
            <div className="pulse-ring delay-1"></div>
            <div className="pulse-ring delay-2"></div>
          </div>
          
          <div 
            className="guide-tooltip"
            style={getTooltipPosition()}
          >
            <div className="tooltip-header">
              <span className="tooltip-emoji">{getCurrentStep().emoji}</span>
              <span className="step-counter">Paso {getCurrentStep().id} de {interactiveSteps.length}</span>
            </div>
            <h3 className="tooltip-title">{getCurrentStep().title}</h3>
            <p className="tooltip-description">{getCurrentStep().description}</p>
            <div className="tooltip-actions">
              <button className="skip-guide-btn" onClick={skipGuide}>
                Saltar Aventura
              </button>
              <button className="next-step-btn" onClick={nextStep}>
                {currentStep === interactiveSteps.length - 1 ? '¡A Jugar!' : 'Siguiente'}
                <span className="btn-arrow">→</span>
              </button>
            </div>
            <div className="step-dots">
              {interactiveSteps.map((_, index) => (
                <div 
                  key={index}
                  className={`step-dot ${index === currentStep ? 'active' : ''}`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="logo-text">SINTIENDO</h1>
          </div>
          
          <div className="user-section" ref={profileRef}>
            <div 
              className="user-avatar"
              onClick={toggleProfileMenu}
            >
              👦
            </div>
            {showProfileMenu && (
              <div className="user-menu">
                <button className="menu-item profile" onClick={handleProfile}>
                  <span className="menu-icon">👤</span>
                  <span className="menu-text">Mi Perfil Mágico</span>
                </button>
                <button className="menu-item logout" onClick={handleLogout}>
                  <span className="menu-icon">🚪</span>
                  <span className="menu-text">Descansar de la Aventura</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="dashboard-hero" ref={welcomeRef}>
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1">😊</div>
            <div className="shape shape-2">🎨</div>
            <div className="shape shape-3">📖</div>
            <div className="shape shape-4">🎤</div>
            <div className="shape shape-5">🌟</div>
            <div className="shape shape-6">🧠</div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="welcome-message">
            <div className="greeting-badge">
              <span className="waving-hand">👋</span>
              ¡Hola, Explorador de Emociones!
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
          <div className="quick-stats" ref={statsRef}>
            <div className="stat-item">
              <div className="stat-number">{actividades.length}</div>
              <div className="stat-label">Aventuras Mágicas</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Logros Brillantes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">12</div>
              <div className="stat-label">Días Mágicos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Navegación por Categorías */}
      <section className="categories-section" ref={categoriesRef}>
        <div className="categories-container">
          <h2 className="categories-title">Elige tu Camino Mágico</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(category.id)}
                style={{ '--category-color': category.color }}
              >
                <span className="category-emoji">{category.emoji}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner-circle"></div>
          </div>
          <p>Cargando aventuras mágicas...</p>
        </div>
      )}

      {/* Grid de Actividades */}
      {!isLoading && (
        <section className="activities-main" ref={activitiesRef}>
          <div className="activities-container">
            <div className="activities-header">
              <h2 className="activities-title">
                {getActivitiesTitle()}
              </h2>
              <div className="activities-count">
                {actividadesFiltradas.length} tesoro{actividadesFiltradas.length !== 1 ? 's' : ''} emocional{actividadesFiltradas.length !== 1 ? 'es' : ''}
              </div>
            </div>

            {/* Mensaje si no hay actividades */}
            {actividadesFiltradas.length === 0 && (
              <div className="no-activities">
                <div className="no-activities-emoji">😴</div>
                <h3>¡Los tesoros están descansando!</h3>
                <p>Pronto tendremos nuevas aventuras mágicas para ti</p>
              </div>
            )}

            {/* Grid de actividades */}
            {actividadesFiltradas.length > 0 && (
              <div className="activities-grid">
                {actividadesFiltradas.map(actividad => (
                  <div 
                    key={actividad.id}
                    className="activity-card"
                    style={getCardStyle(actividad.color)}
                    onClick={() => handleActivityClick(actividad.path)}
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
                        <span className="time-estimate">⏱️ {actividad.time_estimate}</span>
                        <span className="difficulty">⬤ {actividad.difficulty}</span>
                      </div>
                      <div className="action-arrow">→</div>
                    </div>

                    <div className="card-hover-effect"></div>
                    <div className="card-glow"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Sección de Logros Rápidos */}
      {!isLoading && (
        <section className="achievements-preview" ref={achievementsRef}>
          <div className="achievements-container">
            <div className="achievements-header">
              <h2>Tu Colección de Estrellas</h2>
              <a href="/logros" className="view-all-btn">Ver todas las estrellas →</a>
            </div>
            
            <div className="achievements-grid">
              <div className="achievement-mini unlocked">
                <div className="achievement-icon">🎨</div>
                <div className="achievement-info">
                  <h4>Artista Mágico</h4>
                  <p>5 dibujos emocionales completados</p>
                </div>
                <div className="achievement-badge">⭐</div>
              </div>
              
              <div className="achievement-mini unlocked">
                <div className="achievement-icon">✍️</div>
                <div className="achievement-info">
                  <h4>Escritor de Corazones</h4>
                  <p>7 entradas en diario mágico</p>
                </div>
                <div className="achievement-badge">⭐</div>
              </div>
              
              <div className="achievement-mini progress">
                <div className="achievement-icon">🎤</div>
                <div className="achievement-info">
                  <h4>Voz Emocional</h4>
                  <p>3/5 grabaciones de sentimientos</p>
                  <div className="mini-progress">
                    <div className="mini-progress-bar" style={{width: '60%'}}></div>
                  </div>
                </div>
                <div className="achievement-progress">60%</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="dashboard-footer" ref={footerRef}>
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">SINTIENDO</div>
            <p>Explorando emociones, creciendo juntos</p>
          </div>
          
          <div className="footer-links">
            <a href="/ayuda">🆘 Ayuda Mágica</a>
            <a href="/familia">👨‍👩‍👧‍👦 Familia Encantada</a>
            <a href="/privacidad">🔒 Escudo Protector</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChildDashboard;